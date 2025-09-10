
const taskWatcher = require("./jobs/taskWatcher");


module.exports = {
    "task:watcher": {
        interval:"1 minute",
        job: taskWatcher
    }
}
