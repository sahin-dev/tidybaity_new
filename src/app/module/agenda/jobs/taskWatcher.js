const { RRule } = require("rrule")
const { TaskRecurrence } = require("../../../../util/enum")
const RecurringTask = require("../../task/RecurringTask/RecurringTask")
const Task = require("../../task/Task")
const TaskService = require("../../task/task.service")
const { formateDate, formateTime } = require("../../../../util/formateDate")


const taskWatcher = async ()=> {
    const rTasks = await RecurringTask.find({})

    rTasks.forEach(async rTask => {
        let currentDate = new Date()
        if(currentDate >= new Date(rTask.next)){
            
             try {
               
                let next = new Date(currentDate.getTime() + 6*24*60*60*1000)
                let calculatedNextDates = RRule.fromString(rTask.recurrenceRule).between(rTask.next,next, true)
                const payload = await Task.findById(rTask.task)

                calculatedNextDates.forEach(async (date) => {

                        
                    const startDateTime = date
                    const endDateTime = new Date(startDateTime.getTime() + (parseInt(payload.duration)* 60 * 1000))
                    
                    const dayOfWeek = startDateTime.toLocaleDateString("en-us", {
                        weekday: "long",
                    });

                    const startDateStr = formateDate(startDateTime)
                    const startTimeStr = formateTime(startDateTime)

                    const endDateStr = formateDate(endDateTime)
                    const endTimeStr = formateTime(endDateTime)

                    const taskData = {
                        userId: payload.user,
                        assignedTo: payload.assignedTo,
                        roomId: payload.room,
                        duration:payload.duration,
                        taskName: payload.taskName,
                        startDateStr,
                        startTimeStr,
                        endDateStr,
                        endTimeStr,
                        startDateTime,
                        endDateTime,
                        dayOfWeek,
                        recurrence:TaskRecurrence.ONE_TIME,
                        ...(payload.taskDetails && { taskDetails: payload.taskDetails }),
                        ...(payload.additionalMessage && {
                        additionalMessage: payload.additionalMessage,
                        }),
                    };

                    console.log("TaskData",taskData)

                    //Post new task

                    await TaskService.postTask({userId:taskData.userId}, taskData)

                })
                
                

                
                //Update recurrent time for the task
               
                await RecurringTask.findByIdAndUpdate(rTask._id,{next:next, previous:new Date()})
   
            }catch(err){
                console.log("Failed task watcher",err)
            }

        }
           
        }
    )
}

module.exports = taskWatcher