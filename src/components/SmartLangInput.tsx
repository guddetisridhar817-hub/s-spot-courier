import {useRef} from 'react';
import type {ChangeEvent, InputHTMLAttributes, SetStateAction, TextareaHTMLAttributes} from 'react';
import {useLanguage} from '@/src/context/LanguageContext';
import {transliterateWordToTelugu} from '@/src/utils/teluguTransliteration';

type ValueUpdater = (value: SetStateAction<string>) => void;

function useTeluguSpaceTransliteration(
  value: string,
  onValueChange: ValueUpdater,
  enableTransliteration: boolean
) {
  const {lang} = useLanguage();
  const prevValueRef = useRef(value);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const nextValue = e.target.value;
    const prevValue = prevValueRef.current;
    const cursorPos = e.target.selectionStart ?? nextValue.length;
    prevValueRef.current = nextValue;

    onValueChange(nextValue);

    if (!enableTransliteration || lang !== 'te') {
      return;
    }

    // Trigger when a space is inserted after an ASCII Latin word
    const insertedSpace =
      nextValue.length > prevValue.length && cursorPos > 0 && nextValue[cursorPos - 1] === ' ';

    if (!insertedSpace) {
      return;
    }

    const beforeSpace = nextValue.slice(0, cursorPos - 1);
    // Skip URLs (e.g., pasted or edited Google Maps links)
    if (/https?:\/\/\S*$/.test(beforeSpace)) {
      return;
    }

    const match = beforeSpace.match(/(?:^|\s)([a-zA-Z]+)$/);
    if (!match) {
      return;
    }

    const rawWord = match[1];
    const wordStart = beforeSpace.length - rawWord.length;
    const wordEnd = beforeSpace.length;

    void transliterateWordToTelugu(rawWord).then((teluguWord) => {
      if (!teluguWord || teluguWord === rawWord) {
        return;
      }
      onValueChange((latest) => {
        if (latest.slice(wordStart, wordEnd) !== rawWord || latest[wordEnd] !== ' ') {
          return latest;
        }
        const updated = latest.slice(0, wordStart) + teluguWord + latest.slice(wordEnd);
        prevValueRef.current = updated;
        return updated;
      });
    });
  };

  prevValueRef.current = value;
  return handleChange;
}

interface SmartLangInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: string;
  onValueChange: ValueUpdater;
  enableTransliteration?: boolean;
}

export function SmartLangInput({
  value,
  onValueChange,
  enableTransliteration = true,
  ...rest
}: SmartLangInputProps) {
  const handleChange = useTeluguSpaceTransliteration(value, onValueChange, enableTransliteration);
  return <input value={value} onChange={handleChange} {...rest} />;
}

interface SmartLangTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
  value: string;
  onValueChange: ValueUpdater;
  enableTransliteration?: boolean;
}

export function SmartLangTextarea({
  value,
  onValueChange,
  enableTransliteration = true,
  ...rest
}: SmartLangTextareaProps) {
  const handleChange = useTeluguSpaceTransliteration(value, onValueChange, enableTransliteration);
  return <textarea value={value} onChange={handleChange} {...rest} />;
}
