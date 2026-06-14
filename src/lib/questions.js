/* Question bank with stable ids attached (matches the original boot step). */
import { QUESTIONS, TOPICS, RULES, THEORY } from "../data.js";
import { hash } from "./util.js";

QUESTIONS.forEach((q) => {
  q.id = hash(q.code);
});

export const QS = QUESTIONS;
export { TOPICS, RULES, THEORY };
export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
