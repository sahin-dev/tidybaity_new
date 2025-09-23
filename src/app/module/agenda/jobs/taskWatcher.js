const { RRule } = require("rrule")
const { TaskRecurrence } = require("../../../../util/enum")
const RecurringTask = require("../../task/RecurringTask/RecurringTask")
const Task = require("../../task/Task")
const TaskService = require("../../task/task.service")
const { formateDate, formateTime } = require("../../../../util/formateDate")
const getWeekStartEndDays = require("../../../../helper/weekStartEnd")


const taskWatcher = async ()=> {
    const rTasks = await RecurringTask.find({})

    rTasks.forEach(async rTask => {
        let currentDate = new Date()
        if(currentDate >= new Date(rTask.next)){
            
             try {
               
                let { end} = getWeekStartEndDays()
               
                const payload = await Task.findById(rTask.task)
                let calculatedNextDates = RRule.fromString(rTask.recurrenceRule).between(payload.startDateTime,end, true,)

                calculatedNextDates.forEach(async (date) => {

                        
                    const startDateTime = date
                    console.log(date)
                    const startDateStr = formateDate(startDateTime)
                    const startTimeStr = formateTime(startDateTime)


                    const taskData = {
                        userId: payload.user,
                        assignedTo: payload.assignedTo,
                        roomId: payload.room,
                        duration:payload.duration,
                        taskName: payload.taskName,
                        startDateStr,
                        startTimeStr,
                        startDateTime,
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
               
                await RecurringTask.findByIdAndUpdate(rTask._id,{next:new Date(end.getTime() + 24 * 60 * 60 * 1000).setUTCHours(0,0,0,0), previous:new Date()})
   
            }catch(err){
                console.log("Failed task watcher",err)
            }

        }
           
        }
    )
}

module.exports = taskWatcher