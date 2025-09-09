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
        let nextRunAt = new Date(rTask.nextRunAt)

        if(currentDate >= nextRunAt){

            try {
                let calculatedNextRun = RRule.fromString(rTask.recurrenceRule).after(new Date())
                const payload = await Task.findById(rTask.task)

                
                const startDateTime = new Date(
                    `${payload.startDateStr} ${payload.startTimeStr}`
                );



                const taskData = {
                    user: payload.user,
                    assignedTo: payload.assignedTo,
                    room: payload.room,
                    taskName: payload.taskName,
                    startDateStr: payload.startDateStr,
                    startTimeStr: payload.startTimeStr,
                    dayOfWeek: payload.dayOfWeek,
                    startDateTime,
                    dayOfWeek,
                    ...(payload.recurrence && { recurrence: payload.recurrence }),
                    ...(payload.taskDetails && { taskDetails: payload.taskDetails }),
                    ...(payload.additionalMessage && {
                    additionalMessage: payload.additionalMessage,
                    }),
                };

                
                const session = mongoose.startSession()

                await session.withTransaction(async ()=>{
                        await RecurringTask.findByIdAndUpdate(rTask._id,{nextRunAt:calculatedNextRun, lastRunAt})
                        await Task.create(taskData)
                })
            }catch(err){
                console.log("Failed task watcher",err)
            }

        }

    })
}

module.exports = taskWatcher