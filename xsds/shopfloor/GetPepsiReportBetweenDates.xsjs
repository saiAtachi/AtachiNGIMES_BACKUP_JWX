$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var strtDate = viewData.StartDate;
        var endDate = viewData.endDate;
        var Status = viewData.Status;
        var conn = $.hdb.getConnection();
        var zone = viewData.Zone;
        /*var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;*/
        var schemaName 		= "AtachiNGIMES";
        var cdsName 		= "CDSAtachiNGIMES.";
        var query ="";
        if (Status == "PASS" || Status == "FAIL"  && strtDate != null && strtDate != undefined && strtDate != '' && endDate != null && endDate != undefined && endDate != '') 
        {				//SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (y."\ObsoletedTimeStamp\", \''+zone+'\'))
        	 query = "select \"IndexValue\", \"Status\", SUBSTR_BEFORE(TO_VARCHAR(\"Date\"),'.') as \"Date\", \"SNO\" from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"Pepsi\" where \"Date\" between TO_TIMESTAMP('" + strtDate + "', 'dd/MM/yyyy HH24:MI:SS') and TO_TIMESTAMP('" + endDate + "', 'dd/MM/yyyy HH24:MI:SS') and \"Status\" = '" + Status.trim() + "' ";
        }
        else if(Status=="PASS & FAIL"){
        	query = "select \"IndexValue\", \"Status\",  SUBSTR_BEFORE(TO_VARCHAR(\"Date\"),'.') as \"Date\", \"SNO\" from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"Pepsi\" where \"Date\" between TO_TIMESTAMP('"+strtDate+"', 'dd/MM/yyyy HH24:MI:SS') and TO_TIMESTAMP('"+endDate+"', 'dd/MM/yyyy HH24:MI:SS')" ;
        }
        var rs = conn.executeQuery(query);
        var body = [];
        for (var i = 0; i < rs.length; i++) {
            body[i] = rs[i];
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(body));
    }else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("JSON Input format error or invalid input parameter ");
        }
    
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}