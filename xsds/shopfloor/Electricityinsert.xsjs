$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

var responseBody = '';

try { 
       var body = $.request.body;
	   var viewData = JSON.parse(body.asString());
	   var schemaName = viewData.schemaName;
	   var cdsName = viewData.cdsName;
	   var oJSONEntityData = viewData.JSONData;
      
       var EntityObject = XSDS
		.$importEntity(
				schemaName,
				cdsName+"ElectricityData",
				{
				});
      if (EntityObject !== undefined && EntityObject !== null
				&& EntityObject !== "") {
				
		
					 var oEntity= {};	
					 //oEntity.IndexValue =   IndexValue;
					 oEntity.Date =   oJSONEntityData.Date;
				     oEntity.NextDate = oJSONEntityData.NextDate;
					 oEntity.Temperature = oJSONEntityData.Temperature;
					 oEntity.chartdata = oJSONEntityData.chartdata;
					 oEntity.Time =   oJSONEntityData.Time;
					 oEntity.Chartdate =   oJSONEntityData.Chartdate;
					 oEntity.Charttime = oJSONEntityData.Charttime;
					 oEntity.battery = oJSONEntityData.battery;
					 oEntity.signal = oJSONEntityData.signal;
					 oEntity.sensorname =   oJSONEntityData.sensorname;
					 oEntity.sensorid = oJSONEntityData.sensorid;
					 oEntity.UtcDate =  new Date(oJSONEntityData.UtcDate);
					 oEntity.NextUtcDate =  new Date(oJSONEntityData.NextUtcDate);
					
					 var query = 'select max("IndexValue") as MaxIndexValue from "'+schemaName+'"."'+schemaName+'::'+cdsName+'ElectricityData"';
					 var conn = $.hdb.getConnection();
					 var maxIndexValue ="";
						var rs = conn.executeQuery(query);
						for(var i=0;i<rs.length;i++){
							maxIndexValue = rs[i].MAXINDEXVALUE;
						}
						var jsdata = oJSONEntityData.Temperature.split(" ");
						if(maxIndexValue!=null){
						var maxRecord = EntityObject.$find({IndexValue:maxIndexValue});
						var compareDate = maxRecord["Date"];
						var lastDBdata = maxRecord["SumTemp"];
						//lastDBdata = lastDBdata.split(" ");
						if(lastDBdata==null || lastDBdata ==undefined){
							lastDBdata=0.0;
						}
						var TotalSum = parseFloat(lastDBdata)+ parseFloat(jsdata[0]);
						var indexval = maxRecord["IndexValue"];
						oEntity.SumTemp =   TotalSum;
						if(oJSONEntityData.Date!=compareDate){
							oEntity.IndexValue =   indexval+1;
						   var Entity  = new EntityObject(oEntity);
					       Entity.$save();
					       $.response.setBody("Electricity Data inserted Successfully");
						}
						else{
							 $.response.setBody("Readings are already Up-to-Date");
						}
						}else{
							 
							 oEntity.IndexValue = 1;
							 oEntity.SumTemp =   parseFloat(jsdata[0]);
							 var Entity  = new EntityObject(oEntity);
							 Entity.$save();
						       $.response.setBody("Electricity Data inserted Successfully");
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
