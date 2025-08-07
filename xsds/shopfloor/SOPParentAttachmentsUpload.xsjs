// this function is use to upload entity.
var responseBody = "";
var requType = "";
var ticktNum = "";
var slctdSOPFileName = "";
var slctdSOPId = "";
var SOPUpdateObject = "";
var SOPcomments = "";
var SOPNameTF = "";
var ExpirationDateTF = "";
var ParentSOPNameTF = "";
var SOPIDRetrnd = "";

function isFileUploaderEntity(entity) {
    if (entity.headers) {
        var i;
        var fileName = null;
        for (i = 0; i < entity.headers.length; i++) {
            if (entity.headers[i].name && (entity.headers[i].name === "~content_filename")) {
                fileName = entity.headers[i].value;
            }
        }
        return fileName;
    }
    return null;
}
// this function is use to get file.
function getFile() {
    var ticketAttachJson = {};
    try {
        var contents = null;
        var fileName = "";
        var type = "";
        var sessinUsrId = "";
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
            if ($.request.parameters[i].name == "sessionUserId") {
                sessinUsrId = $.request.parameters[i].value;
                responseBody = responseBody + "sessinUsrId: " + sessinUsrId;
                //break;
            } else if ($.request.parameters[i].name == "SOPNameTF") {
                SOPNameTF = $.request.parameters[i].value;
                responseBody = responseBody + "SOPNameTF: " + SOPNameTF;
                //break;
            } else if ($.request.parameters[i].name == "ParentSOPNameTF") {
                ParentSOPNameTF = $.request.parameters[i].value;
                responseBody = responseBody + "ParentSOPNameTF: " + ParentSOPNameTF;
                //break;
            }
        }
        ticketAttachJson.FileType = type;
        ticketAttachJson.FileData = contents;
        ticketAttachJson.FileName = fileName;
        ticketAttachJson.sessinUsrId = sessinUsrId;
        ticketAttachJson.SOPName = SOPNameTF;
        ticketAttachJson.ParentSOPName = ParentSOPNameTF;
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return ticketAttachJson;
}
// this function is use to create uploaded file.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
//var TicketDetailsObj = XSDS.$importEntity(schemaName, ""+cdsName+"TicketDetails",{},{$schemaName : schemaName});
try {
    var jsonObj = getFile();
    SOPIDRetrnd = $.request.parameters.get('SOPIDReturned');
    var schemaName = $.request.parameters.get('schemaName');
    var cdsName = $.request.parameters.get('cdsName');
    var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, "" + cdsName + "SOPParentAttachments", {
        ParentSOPID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SOPParentAttachments\""
        }
    });
    var attachInsertObject = {};
    attachInsertObject.SOPAttachmentsID = SOPIDRetrnd;
    attachInsertObject.SOPName = jsonObj.SOPName;
    attachInsertObject.SOPParentName = jsonObj.ParentSOPName;
    attachInsertObject.FileName = jsonObj.FileName;
    attachInsertObject.FileType = jsonObj.FileType;
    attachInsertObject.FileData = jsonObj.FileData;
    attachInsertObject.UserID = jsonObj.sessinUsrId;
    var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
    newHistoryEntity.$save();
    $.response.setBody("File uploaded successfully." + newHistoryEntity.SOPAttachmentsID);
    $.response.status = $.net.http.CREATED;
    responseBody = responseBody + JSON.stringify("SOPRetrndID is. " + SOPIDRetrnd);
    $.response.setBody(responseBody + " test " + SOPIDRetrnd);
    // Attachments History table insert -- start
    /*var AttachHistoryObj = XSDS.$importEntity(schemaName, ""+cdsName+"SOPHistory",{SOPHistoryID : {$key : "\""+schemaName+"\".\""+schemaName+".sequence::SOPAttachmentsHistory\""}});
    var attachHisObject ={};
    attachHisObject.FileName = jsonObj.FileName;
    attachHisObject.FileType = jsonObj.FileType;
    attachHisObject.FileData = jsonObj.FileData;
    attachHisObject.Comments = jsonObj.SOPcmmnts;
    attachHisObject.Status = "Waiting For Approval";
    attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
    attachHisObject.ModifiedDate = new Date();
    attachHisObject.UserID = jsonObj.sessinUsrId;
    attachHisObject.SOPID = newHistoryEntity.SOPAttachmentsID;
	
    var newHisEntity = new AttachHistoryObj(attachHisObject);
    newHisEntity.$save();
	
    // Attachments History table insert -- end
	
     
     $.response.status = $.net.http.CREATED;
     responseBody =responseBody+JSON.stringify("File uploaded successfully. ");
     //$.response.setBody(responseBody);
     $.response.setBody("File uploaded successfully."+newHistoryEntity.SOPAttachmentsID);
     
     
    $.response.status = $.net.http.CREATED;
    responseBody =responseBody+JSON.stringify("SOPRetrndID is. "+SOPIDRetrnd);
    $.response.setBody(responseBody+" test "+SOPIDRetrnd);*/
    /*if(jsonObj.stdSOPId!=null && jsonObj.stdSOPId != '' && jsonObj.stdSOPId!=undefined){
			
			var SOPObject = XSDS.$importEntity(schemaName, ""+cdsName+"SOP", {}, {$schemaName : schemaName});
			var SOPUpdateObject = SOPObject.$get({SOPAttachmentsID : parseInt(jsonObj.stdSOPId)});
			
			SOPUpdateObject.SOPName = jsonObj.SOPName;
			SOPUpdateObject.FileName = jsonObj.FileName;
			SOPUpdateObject.FileType = jsonObj.FileType;
			SOPUpdateObject.FileData = jsonObj.FileData;
			SOPUpdateObject.Comments = jsonObj.SOPcmmnts;
			SOPUpdateObject.Status = "Waiting For Approval";
			attachInsertObject.CreatedBy = jsonObj.sessinUsrId;
			SOPUpdateObject.CreatedDate = new Date();
			SOPUpdateObject.UserID = jsonObj.sessinUsrId;
			
			//SOPUpdateObject.ExpirationDate = jsonObj.ExpirationDate;
			SOPUpdateObject.ExpirationDate = new Date(jsonObj.ExpirationDate);
			SOPUpdateObject.ParentSOPName = jsonObj.ParentSOPName;
			
			
	    	
	    	SOPUpdateObject.$save();
			
	    	// Attachments History table insert -- start
			
			
			
			var AttachHistoryObj = XSDS.$importEntity(schemaName, ""+cdsName+"SOPHistory",{SOPHistoryID : {$key : "\""+schemaName+"\".\""+schemaName+".sequence::SOPAttachmentsHistory\""}});
			var attachHisObject ={};
			attachHisObject.FileName = jsonObj.FileName;
			attachHisObject.FileType = jsonObj.FileType;
			attachHisObject.FileData = jsonObj.FileData;
			attachHisObject.Comments = jsonObj.SOPcmmnts;
			attachHisObject.Status = "Waiting For Approval";
			//attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
			attachHisObject.ModifiedDate = new Date();
			attachHisObject.UserID = jsonObj.sessinUsrId;
			attachHisObject.SOPID = jsonObj.stdSOPId;
			
	    	var newHisEntity = new AttachHistoryObj(attachHisObject);
	    	newHisEntity.$save();
			
			// Attachments History table insert -- end
			 
			 $.response.status = $.net.http.CREATED;
			 responseBody =responseBody+JSON.stringify("File uploaded successfully. ");
			 //$.response.setBody(responseBody);
			 $.response.setBody("File Updated successfully."+SOPUpdateObject.SOPAttachmentsID);
			 
		}else{
			var ReportProblemInserAttachObj = XSDS.$importEntity(schemaName, ""+cdsName+"SOP",{SOPAttachmentsID : {$key : "\""+schemaName+"\".\""+schemaName+".sequence::SOPAttachments\""}});
			var attachInsertObject ={};
			attachInsertObject.SOPName = jsonObj.SOPName;
			attachInsertObject.FileName = jsonObj.FileName;
			attachInsertObject.FileType = jsonObj.FileType;
			attachInsertObject.FileData = jsonObj.FileData;
			attachInsertObject.Comments = jsonObj.SOPcmmnts;
			attachInsertObject.Status = "Waiting For Approval";
			attachInsertObject.CreatedBy = jsonObj.sessinUsrId;
			attachInsertObject.CreatedDate = new Date();
			attachInsertObject.UserID = jsonObj.sessinUsrId;
			
			//attachInsertObject.ExpirationDate = jsonObj.ExpirationDate;
			attachInsertObject.ExpirationDate = new Date(jsonObj.ExpirationDate);
			attachInsertObject.ParentSOPName = jsonObj.ParentSOPName;
			
			
	    	var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
			newHistoryEntity.$save();
			
			// Attachments History table insert -- start
			
			
			
			var AttachHistoryObj = XSDS.$importEntity(schemaName, ""+cdsName+"SOPHistory",{SOPHistoryID : {$key : "\""+schemaName+"\".\""+schemaName+".sequence::SOPAttachmentsHistory\""}});
			var attachHisObject ={};
			attachHisObject.FileName = jsonObj.FileName;
			attachHisObject.FileType = jsonObj.FileType;
			attachHisObject.FileData = jsonObj.FileData;
			attachHisObject.Comments = jsonObj.SOPcmmnts;
			attachHisObject.Status = "Waiting For Approval";
			attachHisObject.CreatedDate = newHistoryEntity.CreatedDate;
			attachHisObject.ModifiedDate = new Date();
			attachHisObject.UserID = jsonObj.sessinUsrId;
			attachHisObject.SOPID = newHistoryEntity.SOPAttachmentsID;
			
	    	var newHisEntity = new AttachHistoryObj(attachHisObject);
	    	newHisEntity.$save();
			
			// Attachments History table insert -- end
			
			 
			 $.response.status = $.net.http.CREATED;
			 responseBody =responseBody+JSON.stringify("File uploaded successfully. ");
			 //$.response.setBody(responseBody);
			 $.response.setBody("File uploaded successfully."+newHistoryEntity.SOPAttachmentsID);

		}*/
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}