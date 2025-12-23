import { useState } from "react";

export function useRandomScores() {
    const [Score, setScore] = useState([0, 0]);
    const [Account, setAccount] = useState(0);
    const gerarPlacar = () => {
        setAccount(Account + 1);
        const homeScore = Math.floor(Math.random() * 5);
        const awayScore = Math.floor(Math.random() * 5);
        setScore([homeScore, awayScore]);
    };

    const resetarPlacar = () => {
        setScore([0, 0]);
        setAccount(0);
    };

    return {
        Score,
        Account,
        gerarPlacar,
        resetarPlacar,
    }
}
