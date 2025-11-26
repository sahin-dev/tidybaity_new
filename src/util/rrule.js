const { formateTime } = require("./formateDate");


const getRRule = (freq,interval,days,months, startTimeStr)=>{
    let rruleStr= null
   
    // let formattedDate = formateTime(startDateTime)

    // const [hour, minute] = startTimeStr.split(" ")[0].split(":")



    if (freq === 'DAILY'){
       rruleStr= `FREQ=${freq};INTERVAL=${interval}`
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

    return rruleStr /*+=`;BYHOUR=${hour};BYMINUTE=${minute.split(" ")[0]}` */
   
    
}

module.exports = getRRule