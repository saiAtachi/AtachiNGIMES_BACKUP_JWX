$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
	var body = $.request.body;
	if (body !== undefined) {

		var viewData = JSON.parse(body.asString());
		var conn = $.hdb.getConnection();
		var lccdata = viewData.LCCName;
		var len     =  viewData.len;
		var Zone    =  viewData.Zone;
		if(len==1){
		var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Observations",B."Parameter",B."EquipmentID",B."Remarks",B."Capacity",B."Area",A."LccName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCMapping\" B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and A."ProcessStep"=? and A."LccName" in(?) order by B."MapId"';
		var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,lccdata[0]);
		}
		else if(len==2){
			var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Observations",B."Parameter",B."EquipmentID",B."Remarks",B."Capacity",B."Area",A."LccName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCMapping\" B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and A."ProcessStep"=? and A."LccName" in(?,?) order by B."MapId"';
			var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,lccdata[0],lccdata[1]);
	    }
	 	else if(len==3){
		var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\StartTimeStamp\", \''+Zone+'\')),\'.\')"StartTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\CreatedTimeStamp\", \''+Zone+'\')),\'.\')"CreatedTimeStamp",SUBSTR_BEFORE(TO_VARCHAR(UTCTOLOCAL (A."\FinishTimeStamp\", \''+Zone+'\')),\'.\')"FinishTimeStamp",B."Observations",B."Parameter",B."EquipmentID",B."Remarks",B."Capacity",B."Area",A."LccName" from \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCBMR\" A JOIN \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'LCCMapping\" B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and A."ProcessStep"=? and A."LccName" in(?,?,?) order by B."MapId"';
		var rs = conn.executeQuery(query, viewData.BatchNumber,viewData.OperationName,lccdata[0],lccdata[1],lccdata[2]);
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
