import React, { useEffect, useState } from 'react';

import { Language } from '../../Data/languages';
import { isUsageOn, saveUsageChoice } from '../../Utils/usage';

import { Button, Container } from './styles';

const LABELS: Record<
    Language,
    { on: string; off: string; turnOn: string; turnOff: string }
> = {
    'pt-br': {
        on: 'A contagem própria está ligada neste navegador.',
        off: 'A contagem própria está desligada neste navegador.',
        turnOn: 'Ligar contagem',
        turnOff: 'Desligar contagem',
    },
    en: {
        on: 'Our own counter is on in this browser.',
        off: 'Our own counter is off in this browser.',
        turnOn: 'Turn counter on',
        turnOff: 'Turn counter off',
    },
    es: {
        on: 'El contador propio está activado en este navegador.',
        off: 'El contador propio está desactivado en este navegador.',
        turnOn: 'Activar contador',
        turnOff: 'Desactivar contador',
    },
};

/** Liga ou desliga a contagem de visitas neste navegador. */
const UsageChoice: React.FC<{ language: Language }> = ({ language }) => {
    // Só o navegador sabe a escolha: o HTML pré-renderizado sai sem o botão.
    const [isOn, setIsOn] = useState<boolean | null>(null);

    useEffect(() => {
        setIsOn(isUsageOn());
    }, []);

    if (isOn === null) return null;

    const labels = LABELS[language];

    return (
        <Container>
            <span role="status">{isOn ? labels.on : labels.off}</span>
            <Button
                type="button"
                onClick={() => {
                    saveUsageChoice(isOn ? 'off' : 'on');
                    setIsOn(isUsageOn());
                }}
            >
                {isOn ? labels.turnOff : labels.turnOn}
            </Button>
        </Container>
    );
};

export default UsageChoice;
