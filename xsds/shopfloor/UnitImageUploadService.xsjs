// this function is use to upload entity.
var responseBody = "";

function isFileUploaderEntity(entity) {
	if (entity.headers) {
		var i;
		var fileName = null;
		for (i = 0; i < entity.headers.length; i++) {
			responseBody = responseBody + "HPR--->" + entity.headers[i].name
					+ "=" + entity.headers[i].value + "|||";
			if (entity.headers[i].name
					&& (entity.headers[i].name === "~content_filename")) {

				fileName = entity.headers[i].value;
			}
		}
		return fileName;
	}
	return null;
}
// this function is use to get file.
function getFile() {
	var workInsJson = {};
	try {
		var contents = null;
		var fileName = "";
		var type = "";
		var sequenceId = "";
		var i;
		for (i = 0; i < $.request.entities.length; i++) {
			fileName = isFileUploaderEntity($.request.entities[i]);
			if (fileName !== null && fileName !== undefined) {
				type = $.request.entities[i].contentType;

				contents = $.request.entities[i].body.asArrayBuffer();
				break;
			}
		}

		for (i = 0; i < $.request.parameters.length; ++i) {
			responseBody = responseBody + "PR--->"
					+ $.request.parameters[i].name +  "=" + $.request.parameters[i].value + "|||";
			switch ($.request.parameters[i].name) {
			case "Context":
				workInsJson.Context = $.request.parameters[i].value;
				break;
			case "Comments":
				workInsJson.Comments = $.request.parameters[i].value;
				break;
			case "UnitStatusKey":
				workInsJson.UnitStatusKey = parseInt($.request.parameters[i].value);
				break;

			}
			

		}

		workInsJson.FileType = type;
		workInsJson.FileData = contents;
		workInsJson.FileName = fileName;
		

	} catch (e) {
		throw "Failed to upload file: EXCEPTION=" + e.message;
	}
	return workInsJson;
}
// this function is use to create uploaded file.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
	 var schemaName = $.request.parameters.get('schemaName');
	 var cdsName = $.request.parameters.get('cdsName');

	var EntityObject = XSDS.$importEntity(schemaName, cdsName+"UnitImages", {
		SequenceId : {
			$key : "\""+schemaName+"\".\""+schemaName+".sequence::UnitImageId\""
		}
	});
	responseBody = responseBody + "Before File Retrival";
	var jsonObj = getFile();
	responseBody = responseBody + "File Data Retrived";
	var object=EntityObject.$find({UnitStatusKey:jsonObj.UnitStatusKey})
	
	
	if(object===null)
		{
		var oEntity=new EntityObject(jsonObj);
		oEntity.$save();
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify("New Image and Data Uploaded for "
				+ oEntity.FileName));
		}else
			{
			
			object.FileType = jsonObj.FileType;
			object.FileData = jsonObj.FileData;
			object.FileName = jsonObj.FileName;
			object.Context = jsonObj.Context;
			object.Comments = jsonObj.Comments;
			object.$save();
			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify("Existing Image and Data Modified for "
					+ object.FileName));
			}
	
	
	
	responseBody = responseBody + "2";
	

} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {

}
