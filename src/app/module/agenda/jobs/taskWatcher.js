const { RRule } = require("rrule")
const { TaskRecurrence } = require("../../../../util/enum")
const RecurringTask = require("../../task/RecurringTask/RecurringTask")
const Task = require("../../task/Task")
const TaskService = require("../../task/task.service")
const { default: mongoose } = require("mongoose")


const taskWatcher = async ()=> {
    const tasks = await RecurringTask.find({})

    tasks.forEach(async rTask => {
        let currentDate = new Date()
        let nextRun = new Date(rTask.nextRunAt)

        if(currentDate >= nextRun){

            try {
                let calculatedNextRun = RRule.fromString(rTask.recurrenceRule).after(new Date(), true)
                const payload = await Task.findById(rTask.task)

                
                const startDateTime = nextRun
                const endDateTime = new Date(startDateTime.getTime() + (parseInt(payload.duration) * 1000))
                
                  const dayOfWeek = startDateTime.toLocaleDateString("en-us", {
                    weekday: "long",
                  });


                const taskData = {
                    user: payload.user,
                    assignedTo: payload.assignedTo,
                    room: payload.room,
                    taskName: payload.taskName,
                    startDateStr: `${nextRun.getMonth()}-${nextRun.getDate()}-${nextRun.getFullYear()}`,
                    startTimeStr: `${nextRun.getUTCHours()}:${nextRun.getUTCMinutes()}`,
                    startDateTime,
                    endDateTime,
                    dayOfWeek,
                    recurrence:TaskRecurrence.ONE_TIME,
                    ...(payload.taskDetails && { taskDetails: payload.taskDetails }),
                    ...(payload.additionalMessage && {
                    additionalMessage: payload.additionalMessage,
                    }),
                };

                //Post new task

                await TaskService.postTask(payload.user, taskData)
                //Update recurrent time for the task
               
                await RecurringTask.findByIdAndUpdate(rTask._id,{nextRunAt:calculatedNextRun, lastRunAt})
   
            }catch(err){
                console.log("Failed task watcher",err)
            }

        }

    })
}

module.exports = taskWatcher