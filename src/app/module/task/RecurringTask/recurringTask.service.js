const  {RRule}  = require("rrule")
const RecurringTask  = require("./RecurringTask")

const { TaskRecurrence } = require("../../../../util/enum")
const getRRule = require("../../../../util/rrule")
const validateFields = require("../../../../util/validateFields")


const createRecurringTask  = async (taskId,payload)=>{


  if(payload.recurrence === TaskRecurrence.RECURRENT){
    validateFields(payload, ["freq", "interval", "days", 'months'])
    const {freq, interval, days, months} = payload
    let recurrenceRule = getRRule(freq, interval, days, months)

    
  const startDateTime = new Date(
    `${payload.startDateStr} ${payload.startTimeStr}`
  );


    return await RecurringTask.create({task:taskId, recurrenceRule:recurrenceRule,nextRunAt:RRule.fromString(recurrenceRule).after(new Date(startDateTime))})
  }

}

 const recurringTaskService = {
    createRecurringTask
}

module.exports = recurringTaskService