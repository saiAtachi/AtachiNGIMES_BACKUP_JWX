$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

var responseBody = '';

try {
       var body = $.request.body;
	   var viewData = JSON.parse(body.asString());
	   var oJSONEntityData = viewData.JSONData;
	   var schemaName 		= viewData.schemaName;
	   var cdsName 		= viewData.cdsName;
       var EntityObject = XSDS
		.$importEntity(
				schemaName,
				cdsName+"PulseCounterDataHistory",
				{
				});
      if (EntityObject !== undefined && EntityObject !== null
				&& EntityObject !== "") {
				
		 
					 var oEntity= {};	
					 oEntity.Date =   oJSONEntityData.Date;
				     oEntity.NextDate = oJSONEntityData.NextDate;
					 oEntity.Temperature = parseInt(oJSONEntityData.Temperature);
					 oEntity.Time =   oJSONEntityData.Time;
					 oEntity.Chartdate =   oJSONEntityData.Chartdate;
					 oEntity.Charttime = oJSONEntityData.Charttime;
					 oEntity.battery = oJSONEntityData.battery;
					 oEntity.signal = oJSONEntityData.signal;
					 oEntity.sensorname =   oJSONEntityData.sensorname;
					 oEntity.sensorid = oJSONEntityData.sensorid;
					 oEntity.UtcDate =  new Date(oJSONEntityData.UtcDate);
					 oEntity.NextUtcDate =  new Date(oJSONEntityData.NextUtcDate);
				
					 var query = 'select max("IndexValue") as MaxIndexValue from "'+schemaName+'"."'+schemaName+'::'+cdsName+'PulseCounterDataHistory"';
					 var conn = $.hdb.getConnection();
					 var maxIndexValue ="";
						var rs = conn.executeQuery(query);
						for(var i=0;i<rs.length;i++){
							maxIndexValue = rs[i].MAXINDEXVALUE;
						}
						 
						if(maxIndexValue!=null){
						var maxRecord = EntityObject.$find({IndexValue:maxIndexValue});
						var compareDate = maxRecord["Date"];
						var indexval = maxRecord["IndexValue"];
						if(oJSONEntityData.Date!=compareDate){
							oEntity.IndexValue =   indexval+1;
						   var Entity  = new EntityObject(oEntity);
					       Entity.$save();
					       $.response.setBody("Bottle Counting Data inserted Successfully");
						}
						else{
							$.response.setBody("Readings are already Up-to-Date")
						}
						}else{
							 
							 oEntity.IndexValue = 1;
							 var Entity  = new EntityObject(oEntity);
							 Entity.$save();
						       $.response.setBody("Bottle Counting Data inserted Successfully");
						}
					 $.response.status = $.net.http.CREATED;
						
					 
				
	
			} else {
				$.response.status = $.net.http.BAD_REQUEST;
				$.response.setBody("Invalid Entity Name"); 
			}
		 

} catch (exception) {
	responseBody = responseBody + ' [' + exception.message + ']';
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {

}
