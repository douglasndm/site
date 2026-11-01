import { PassThrough, Transform } from 'node:stream';
import { createReadableStreamFromReadable } from '@react-router/node';
import { isbot } from 'isbot';
import { renderToPipeableStream } from 'react-dom/server';
import { ServerRouter, type EntryContext } from 'react-router';
import { ServerStyleSheet } from 'styled-components';

function injectIntoHead(html: string): Transform {
    let buffer = '';
    let injected = false;

    return new Transform({
        transform(chunk, _encoding, callback) {
            if (injected) {
                callback(null, chunk);
                return;
            }
            buffer += chunk.toString();
            const index = buffer.indexOf('</head>');
            if (index === -1) {
                callback();
                return;
            }
            injected = true;
            const out = buffer.slice(0, index) + html + buffer.slice(index);
            buffer = '';
            callback(null, out);
        },
        flush(callback) {
            callback(null, buffer);
        },
    });
}

export default function handleRequest(
    request: Request,
    responseStatusCode: number,
    responseHeaders: Headers,
    routerContext: EntryContext
): Promise<Response> {
    return new Promise((resolve, reject) => {
        const sheet = new ServerStyleSheet();
        const readyOption = isbot(request.headers.get('user-agent') || '')
            ? 'onAllReady'
            : 'onShellReady';

        const { pipe, abort } = renderToPipeableStream(
            sheet.collectStyles(
                <ServerRouter context={routerContext} url={request.url} />
            ),
            {
                [readyOption]() {
                    const body = new PassThrough();
                    // styled-components: injeta os <style> coletados antes de </head>
                    const styleTags = sheet.getStyleTags();
                    sheet.seal();
                    const stream = createReadableStreamFromReadable(
                        body.pipe(injectIntoHead(styleTags))
                    );

                    responseHeaders.set('Content-Type', 'text/html');
                    resolve(
                        new Response(stream, {
                            headers: responseHeaders,
                            status: responseStatusCode,
                        })
                    );
                    pipe(body);
                },
                onShellError(error: unknown) {
                    sheet.seal();
                    reject(error);
                },
            }
        );

        setTimeout(abort, 10000);
    });
}
