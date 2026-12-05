import { createContext, useContext } from 'react';
import { tr, type Lang, type Text } from './data';

export const LangContext = createContext<Lang>('en');

export function useT() {
  const lang = useContext(LangContext);
  return (text: Text) => tr(text, lang);
}
