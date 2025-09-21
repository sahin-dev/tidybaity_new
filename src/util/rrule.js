

const getRRule = (freq,interval,days,months, startDateTime)=>{
    let rruleStr= null

     const formatter = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    let formattedDate = formatter.format(startDateTime)

    const [hour, minute] = formattedDate.split(":")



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

    return rruleStr+=`;BYHOUR=${hour};BYMINUTE=${minute}`
   
    
}

module.exports = getRRule