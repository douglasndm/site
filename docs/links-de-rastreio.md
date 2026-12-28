# Links de rastreio (Umami)

Os botões dos apps abrem links curtos do Umami, que contam o clique e
redirecionam para a loja ou para o site do app.

## Criar um link

1. Abra <https://umami.douglasndm.dev/links> e busque o app, para não repetir um
   link que já existe.
2. Clique em **Add link** e preencha:

| Campo           | Formato                              | Exemplo                                |
| --------------- | ------------------------------------ | -------------------------------------- |
| Name            | `origem -> app -> loja`              | `douglasndm -> tropijet -> play store` |
| Destination URL | depende do destino (veja abaixo)     |                                        |
| Slug            | `app-origem-loja`, em minúsculas     | `tropijet-douglasndm-googleplay`       |

O slug termina em `-googleplay` ou `-appstore`. No link para o site do app, não
tem final: `playtrax-douglasndm`.

## Destination URL

### Google Play

```
https://play.google.com/store/apps/details?id=PACOTE&referrer=utm_source%3Ddouglasndm.dev%26utm_medium%3Dreferral
```

Troque `PACOTE` pelo pacote do app (ex.: `com.tropijet.game`).

As marcas UTM vão todas dentro do parâmetro `referrer`, por isso o `=` vira `%3D`
e o `&` vira `%26`. Sem essa codificação, a loja lê o `utm_medium` como um
parâmetro separado, fora do `referrer`.

### App Store

```
https://apps.apple.com/app/idAPPLE_ID
```

Sem UTM. O Apple ID é o número em App Store Connect > Informações do app.

### Site do app

```
https://playtrax.app/?utm_source=douglasndm.dev&utm_medium=referral
```

Aqui as marcas vão direto na URL, sem codificar.

### Marcas

- `utm_source`: de onde a pessoa vem. Neste site, `douglasndm.dev`. Se o link
  ficar em outro lugar, use o nome dele (ex.: `validades.com`, `validadesapp`).
- `utm_medium`: o tipo de origem. Usamos sempre `referral`.

## Endereço público

O painel mostra o link com `umami.douglasndm.dev`, mas esse endereço **pede
login**. Use o mesmo slug em um domínio público:

| App                  | Domínio             |
| -------------------- | ------------------- |
| Controle de Validade | `go.validades.com`  |
| Vod2Clips            | `go.vod2clips.live` |
| Playtrax             | `go.playtrax.app`   |
| Tropijet             | `go.douglasndm.dev` |

Para um app sem domínio próprio, use `go.douglasndm.dev`.

## Colocar no site

Em `src/Data/Applications.json`, mantenha o endereço direto e adicione o link do
Umami no campo ao lado:

| Destino     | Endereço direto | Link do Umami         |
| ----------- | --------------- | --------------------- |
| Google Play | `GooglePlay`    | `GooglePlayUmamiLink` |
| App Store   | `AppStore`      | `AppStoreUmamiLink`   |
| Site do app | `MoreInfoURL`   | `UmamiLink`           |

O endereço direto é obrigatório: sem ele o botão não aparece. Ele também é usado
fora de `douglasndm.dev` (como no `localhost`) e para quem não permite a contagem
(`linkFor`, em `src/Utils/usage.ts`).

## Testar

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://go.douglasndm.dev/q/tropijet-douglasndm-googleplay
```

O esperado é `307` e a Destination URL completa. Se aparecer um endereço do
`cloudflareaccess.com`, o domínio usado foi o do painel.
