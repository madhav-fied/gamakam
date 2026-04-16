"use client"

import type ButtonProps from "./Button"
import ButtonList from "./ButtonList"

const SWARAS = {
    "s": {
        html: <p>Sa</p>,
        id: 0,
        multiplier: 1,
    },
    "r1": {
        html: <p>Re<sub>1</sub></p>,
        id: 1,
        multiplier: 9 / 8,
    },
    "r2": {
        html: <p>Re<sub>2</sub></p>,
        id: 2,
        multiplier: 9 / 8,
    },
    "r3": {
        html: <p>Re<sub>3</sub></p>,
        id: 3,
        multiplier: 9 / 8,
    },
    "g1": {
        html: <p>Ga<sub>1</sub></p>,
        id: 2,
        multiplier: 5 / 4,
    },
    "g2": {
        html: <p>Ga<sub>2</sub></p>,
        id: 3,
        multiplier: 5 / 4,
    },
    "g3": {
        html: <p>Ga<sub>3</sub></p>,
        id: 4,
        multiplier: 5 / 4,
    },
    "m1": {
        html: <p>Ma<sub>1</sub></p>,
        id: 5,
        multiplier: 4 / 3,
    },
    "m2": {
        html: <p>Ma<sub>2</sub></p>,
        id: 6,
        multiplier: 4 / 3,
    },
    "p": {
        html: <p>Pa</p>,
        id: 7,
        multiplier: 3 / 2,
    },
    "d1": {
        html: <p>Da<sub>1</sub></p>,
        id: 8,
        multiplier: 5 / 3,
    },
    "d2": {
        html: <p>Da<sub>2</sub></p>,
        id: 9,
        multiplier: 5 / 3,
    },
    "d3": {
        html: <p>Da<sub>3</sub></p>,
        id: 10,
        multiplier: 5 / 3,
    },
    "n1": {
        html: <p>Ni<sub>1</sub></p>,
        id: 9,
        multiplier: 15 / 8,
    },
    "n2": {
        html: <p>Ni<sub>2</sub></p>,
        id: 10,
        multiplier: 15 / 8,
    },
    "n3": {
        html: <p>Ni<sub>3</sub></p>,
        id: 11,
        multiplier: 15 / 8,
    },
    "S": {
        html: <p>Sa'</p>,
        id: 12,
        multiplier: 2,
    },
}


const generate_sound = (multiplier: number, base_frequency: number) => {
    let frequency = base_frequency * multiplier;

    const playNote = () => {
        let duration = 1
        const audioCtx = new window.AudioContext();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.01);
        oscillator.start();

        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        oscillator.stop(audioCtx.currentTime + duration);
    }

    return playNote;
}


export default function Swaras() {

    const lower_sthayi: ButtonProps[] = Object.values(SWARAS).map((swara) => {
        return {
            children: swara.html,
            size: "m",
            executable: generate_sound(swara.multiplier, 120)
        }
    })

    const madhya_sthayi: ButtonProps[] = Object.values(SWARAS).map((swara) => {
        return {
            children: swara.html,
            size: "m",
            executable: generate_sound(swara.multiplier, 240)
        }
    })

    const upper_sthayi: ButtonProps[] = Object.values(SWARAS).map((swara) => {
        return {
            children: swara.html,
            size: "m",
            executable: generate_sound(swara.multiplier, 480)
        }
    })


    return (
        <div>
            {/* <ButtonList buttons={lower_sthayi} /> */}
            <ButtonList buttons={madhya_sthayi} />
            {/* <ButtonList buttons={upper_sthayi} /> */}
        </div>
    )
}