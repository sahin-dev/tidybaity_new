const { RRule } = require("rrule")
const { TaskRecurrence } = require("../../../../util/enum")
const RecurringTask = require("../../task/RecurringTask/RecurringTask")
const Task = require("../../task/Task")
const TaskService = require("../../task/task.service")
const { formateDate, formateTime } = require("../../../../util/formateDate")
const getWeekStartEndDays = require("../../../../helper/weekStartEnd")


const taskWatcher = async ()=> {
    console.log("task running....")
    const rTasks = await RecurringTask.find({})


    rTasks.forEach(async rTask => {
        let currentDate = new Date()


        if(currentDate >= new Date(rTask.next)){
            
             try {
               
                let { end} = getWeekStartEndDays()
            
                const payload = await Task.findById(rTask.task)
                console.log(payload.startDateTime)
                let calculatedNextDates = RRule.fromString(rTask.recurrenceRule).between(payload.startDateTime,end, true,)
              
                let dateCount = calculatedNextDates.length
  

                calculatedNextDates.forEach(async (date) => {

                    const startDateTime = date
                    const startDateStr = formateDate(startDateTime)
                    const startTimeStr = formateTime(startDateTime)


                    const taskData = {
                        userId: payload.user,
                        assignedTo: payload.assignedTo,
                        roomIds: [payload.room],
                        duration:payload.duration,
                        taskName: payload.taskName,
                        startDateStr,
                        startTimeStr: payload.startTimeStr,
                        endTimeStr:payload.endTimeStr,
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
                console.log("update re_task next date")

                if(calculatedNextDates.length > 0)
                    await RecurringTask.findByIdAndUpdate(rTask._id,{next:new Date(RRule.fromString(payload.recurrenceRule).after(calculatedNextDates[dateCount-1]).setUTCHours(0,0,0,0)), previous:new Date()})
   
            }catch(err){
                console.log("Failed task watcher",err)
            }

        }
           
        }
    )
}

module.exports = taskWatcher