import { dictionary } from "cmu-pronouncing-dictionary";
import { GreggEngine } from "../index";
import { pronouncerFromDictionary } from "../cmu";

/** Engine wired to the CMU dictionary (Node / server only). */
export const nodeEngine = new GreggEngine(pronouncerFromDictionary(dictionary));
