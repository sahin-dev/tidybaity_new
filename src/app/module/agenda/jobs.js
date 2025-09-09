
const taskWatcher = require("./jobs/taskWatcher");


module.exports = {
    "tansk:watcher": {
        interval:"1 minute",
        job: taskWatcher
    }
}
