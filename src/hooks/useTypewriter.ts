import {useEffect, useState} from "react";

export function useTypewriter(text: string, speed: number = 20): string{
    const [displayed, setDisplayed] = useState<string>('');

    useEffect(() =>{

        if(!text){
            setDisplayed('');
            return;
        }
        setDisplayed('');
        
        let i = 0;

        const interval = setInterval(() => {
            if (i < text.length) {
                setDisplayed(prev => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed);
    }, [text, speed]);
    return displayed;
}