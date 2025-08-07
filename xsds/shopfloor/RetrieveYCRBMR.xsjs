$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var body = $.request.body;
	if (body !== undefined) {

		var viewData = JSON.parse(body.asString());
		var conn = $.hdb.getConnection();
		var ycrdata = viewData.YCRName;
		var len     =  viewData.len;
		var Zone    =  viewData.Zone;
		if(len==1){
		var query = 'select A."ProcessStep",A."SetName",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Key",B."Value",A."YcrName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRMapping\" B ON A."PDSObjectID"=B."PDSObjectID" JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Unit\" C ON A."BatchNumber.UnitKey"=C."UnitKey" WHERE C."UnitNumber"=? and A."ProcessStep"=? and A."YcrName" in(?) order by A."ProcessStep",B."MapId"';
		var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,ycrdata[0]);
		}
		if(len==2){
			var query = 'select A."ProcessStep",A."SetName",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Key",B."Value",A."YcrName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRMapping\" B ON A."PDSObjectID"=B."PDSObjectID" JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Unit\" C ON A."BatchNumber.UnitKey"=C."UnitKey" WHERE C."UnitNumber"=? and A."ProcessStep"=? and A."YcrName" in(?,?) order by A."ProcessStep",B."MapId"';
			var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,ycrdata[0],ycrdata[1]);
			}
		if(len==3){
			var query = 'select A."ProcessStep",A."SetName",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Key",B."Value",A."YcrName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRMapping\" B ON A."PDSObjectID"=B."PDSObjectID" JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Unit\" C ON A."BatchNumber.UnitKey"=C."UnitKey" WHERE C."UnitNumber"=? and A."ProcessStep"=? and A."YcrName" in(?,?,?) order by A."ProcessStep",B."MapId"';
			var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,ycrdata[0],ycrdata[1],ycrdata[2]);
			}
		if(len==4){
			var query = 'select B."Key",B."Value",A."YcrName",A."SetName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'YCRMapping\" B ON A."PDSObjectID"=B."PDSObjectID" JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'Unit\" C ON A."BatchNumber.UnitKey"=C."UnitKey" WHERE  C."UnitNumber"=? and A."ProcessStep"=? and A."YcrName" in(?) order by B."MapId"';
			var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,viewData.YCRName);
			}
		var body = [];
		for (var i = 0; i < rs.length; i++) {
			body[i] = rs[i];
		}
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify(body));

	} else {
		$.response.status = $.net.http.BAD_REQUEST;
		$.response.setBody("JSON Input format error or invalid input parameter ");
	}
} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);
} finally {

}
