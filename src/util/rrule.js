
const {RRule} = require("rrule")

const getRRule = (freq,interval,days,months)=>{
    let rruleStr= null


    if (freq === 'DAILY'){
       rruleStr= `FREQ=${ferq};INTERVAL=${interval}`
    }
    else if (freq === 'WEEKLY'){
       rruleStr= `FREQ=${freq};INTERVAL=${interval}`

       if(days){
            rruleStr+=`;BYDAY=${days.join(',')}`
       }
    }
    else if (freq === 'MONTHLY'){
        rruleStr=`FREQ=${freq};INTERVAL=${interval}`

        if(days){
            rruleStr+=`;BYDAY=${days.join(',')}`
       }
    }

    else if (ferq === "YEARLY"){
        rruleStr=`FREQ=${freq};INTERVAL=${interval}`
        if(days){
            rruleStr+=`;BYDAY=${days.join(',')}`
       }
       if(months){
        rruleStr+=`;BYMONTH=${months.join(',')}`
       }
    }

    return RRule.fromString(rruleStr)
   
    
}


module.exports = getRRule