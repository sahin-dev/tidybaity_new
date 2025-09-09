import { RRule } from "rrule"
import RecurringTask from "./RecurringTask"

const { TaskRecurrence } = require("../../../../util/enum")
const getRRule = require("../../../../util/rrule")
const validateFields = require("../../../../util/validateFields")


const createRecurringTask  = async (taskId,payload)=>{


  if(payload.recurrence === TaskRecurrence.RECURRENT){
    validateFields(payload, ["freq", "interval", "days", 'months'])
    const {freq, interval, days, months} = payload
    let recurrenceRule = getRRule(freq, interval, days, months)

    await RecurringTask.create({task:taskId, recurrenceRule:recurrenceRule,nextRunAt:RRule.fromString(recurrenceRule).after(new Date())})
  }

}

export const recurringTaskService = {
    createRecurringTask
}