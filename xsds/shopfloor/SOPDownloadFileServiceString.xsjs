var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var fileId = $.request.parameters.get('slctdIdVar');
    var entity = $.request.parameters.get('Entity');
    var schemaName = $.request.parameters.get('schemaName');
    var cdsName = $.request.parameters.get('cdsName');
    var sEntityName = entity;
    var keyData = {
        SOPAttachmentsID: fileId
    };
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
            $schemaName: schemaName
        });
        var oEntity = EntityObject.$get(keyData);
        if (oEntity !== null) {
            var fileName = oEntity.FileName.trim();
            //var fileArr = fileName.split(".");
            fileName = fileName.replace(/ /g, "_");
            if (oEntity.Attachment !== null) {
                if (oEntity.FileType === "image/jpeg") {
                    $.response.headers.set("Content-Disposition", "Content-Disposition: attachment;  filename=" + fileName);
                    $.response.contentType = 'image/jpg';
                    $.response.setBody(oEntity.FileData);
                    $.response.status = $.net.http.OK;
                } else {
                    //$.response.headers.set("Content-Disposition","Content-Disposition: attachment; filename="+fileName);
                    $.response.headers.set("Content-Disposition", "Content-Disposition: inline; filename=" + fileName);
                    $.response.contentType = oEntity.FileType;
                    $.response.setBody(oEntity.FileData);
                    /*var res = "";
					var arrayBuffer = oEntity.FileData; // Note: not oReq.responseText
					
			
					  if (arrayBuffer) {
					    var byteArray = new Uint8Array(arrayBuffer);
					    for (var i = 0; i < byteArray.byteLength; i++) {
					    	res += String.fromCharCode(byteArray[i]);
					    	
					      // do something with each byte in the array
					    }
					  }
					  $.response.setBody(JSON.stringify(res));	
					var i;
					var cumulatedBody = "";
					for (i = 0; i < $.response.entities.length; ++i) {
					    if ($.response.entities[i].body) {
					        cumulatedBody = cumulatedBody + $.response.entities[i].body.asString();
					    }
					}
                */
                    $.response.status = $.net.http.OK;
                }
            } else {
                $.response.status = $.net.http.OK;
                $.response.setBody(JSON.stringify("File not found"));
            }
        } else {
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Workinstruction is null"));
        }
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}