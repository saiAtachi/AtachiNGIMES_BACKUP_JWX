var responseBody = null;
var conn = $.hdb.getConnection();
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;


            try {
            var body = $.request.body;
            var viewData = JSON.parse(body.asString());
            var schemaName 		= viewData.schemaName;
            var  cdsName		= viewData.cdsName;
            RemoveData(schemaName,cdsName);
          

} catch (exception) {
      responseBody = responseBody + 'Exception===>' + exception.message;
      $.response.status = $.net.http.BAD_REQUEST;
      $.response.setBody(responseBody);

} 

 
function RemoveData(schemaName,cdsName){
      var query = "delete from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"PulseCounterData\"";
      try {
     var st= conn.executeUpdate(query);
      conn.commit();
      $.response.status = $.net.http.CREATED;
      $.response.setBody(JSON.stringify("Record Deleted Successfully"));
      } catch (exception) {
            responseBody = responseBody + 'Exception===>' + exception.message;
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(responseBody);

      } 
}

