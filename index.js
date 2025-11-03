"use strict";

import { User } from "./user.js";
import { Task } from "./task.js";

const message = "писать код";
const task = new Task(message);
const user = new User(task);

user.do();
