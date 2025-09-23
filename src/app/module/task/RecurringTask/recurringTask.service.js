const  {RRule}  = require("rrule")
const RecurringTask  = require("./RecurringTask")

const { TaskRecurrence } = require("../../../../util/enum")
const getRRule = require("../../../../util/rrule")
const validateFields = require("../../../../util/validateFields")
const Task = require("../Task")
const parseDateTime = require("../../../../util/parseDateTume")


const createRecurringTask  = async (taskId,payload)=>{

  
  const startDateTime = parseDateTime(
    `${payload.startDateStr} ${payload.startTimeStr}`
  );



  if(payload.recurrence === TaskRecurrence.RECURRENT){
    validateFields(payload, ["freq", "interval", "days", 'months'])
    const {freq, interval, days, months} = payload
    let recurrenceRule = getRRule(freq, interval, days, months,startDateTime)
    console.log(recurrenceRule)
    

  await Task.findOneAndUpdate({_id:taskId}, {recurrenceRule, recurrenceStr:RRule.fromString(recurrenceRule).toText()})


    return await RecurringTask.create({task:taskId, recurrenceRule:recurrenceRule,next:Date.now()})
  }

}

 const recurringTaskService = {
    createRecurringTask
}

module.exports = recurringTaskService