import { initTodo } from "./todo.js";
import { initNotes } from "./notes.js";
import { initTimer } from "./timer.js";
import { initWeather } from "./weather.js";

document.addEventListener("DOMContentLoaded", () => {
  const todoRoot = document.querySelector("#todo-widget .widget-body");
  const notesRoot = document.querySelector("#notes-widget .widget-body");
  const timerRoot = document.querySelector("#timer-widget .widget-body");
  const weatherRoot = document.querySelector("#weather-widget .widget-body");

  if (todoRoot) initTodo(todoRoot);
  if (notesRoot) initNotes(notesRoot);
  if (timerRoot) initTimer(timerRoot);
  if (weatherRoot) initWeather(weatherRoot);
});