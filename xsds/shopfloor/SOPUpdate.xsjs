// this function is use to upload entity.
var responseBody = "";
var requType = "";
var ticktNum = "";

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
            } else if ($.request.parameters[i].name == "reqType") {
                requType = $.request.parameters[i].value;
                responseBody = responseBody + "requType : " + requType;
                //break;
            } else if ($.request.parameters[i].name == "ticketNum") {
                ticktNum = $.request.parameters[i].value;
                responseBody = responseBody + "ticktNum: " + ticktNum;
                //break;
            }
        }
        ticketAttachJson.FileType = type;
        ticketAttachJson.FileData = contents;
        ticketAttachJson.FileName = fileName;
        ticketAttachJson.sessinUsrId = sessinUsrId;
        ticketAttachJson.requType = requType;
        ticketAttachJson.ticktNum = ticktNum;
    } catch (e) {
        throw "Failed to upload file: EXCEPTION=" + e.message;
    }
    return ticketAttachJson;
}

function savePrintRequest() {}
// this function is use to create uploaded file.
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var connSlect = $.hdb.getConnection();
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    //var oJSONEntityData = viewData.JSONEntityData;
    var FileNam = viewData.FileName;
    var FileTyp = viewData.FileType;
    var SOPAttachID = viewData.SOPAttachmentsID;
    var SOPStatus = viewData.Status;
    var PrintReq = viewData.PrintRequest;
    var Cmmnts = viewData.Comments;
    var SessionUser = viewData.UserID;
    var SOPName = viewData.SOPName;
    var PrintReqID = viewData.PrntReqID;
    responseBody = responseBody + ' PrintReqID' + ' PrintReq: ' + PrintReq;
    var PrintObj = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "SOPPrintRequest", {
        PrintReqD: {
            $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::SOPPrintRequest\""
        }
    }, {
        $schemaName: viewData.schemaName
    });
    var CheckPrintObj = PrintObj.$findAll({
        SOPAttachmentsID: parseInt(SOPAttachID),
        RequestedBy: SessionUser,
        Status: PrintReq
    });
    if (false) {
        responseBody = responseBody + ' 44578455';
        //!=null && CheckPrintObj=='' && CheckPrintObj==undefined
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify(new Date());
        $.response.setBody(responseBody);
    } else {
        //responseBody =responseBody+' 1';
        var SOPObject = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "SOP", {}, {
            $schemaName: viewData.schemaName
        });
        var SOPUpdateObject = SOPObject.$get({
            SOPAttachmentsID: parseInt(SOPAttachID)
        });
        if (PrintReq != null && PrintReq != '' && (PrintReq == 'Request For Print' || PrintReq == 'Approve Print' || PrintReq == 'Deny Print')) {
            var attachHisObject = {};
            attachHisObject.SOPAttachmentsID = SOPUpdateObject.SOPAttachmentsID;
            attachHisObject.SOPName = SOPUpdateObject.SOPName;
            if (PrintReq == 'Request For Print') {
                attachHisObject.RequestedBy = SessionUser;
                attachHisObject.RequestedDate = new Date();
            } else if (PrintReq == 'Approve Print') {
                attachHisObject.ApprovedBy = SessionUser;
                attachHisObject.ApprovedDate = new Date();
            } else if (PrintReq == 'Deny Print') {
                attachHisObject.DeniedBy = SessionUser;
                attachHisObject.DeniedDate = new Date();
            }
            attachHisObject.Comments = Cmmnts;
            attachHisObject.Status = PrintReq;
            var newHisEntity = new PrintObj(attachHisObject);
            newHisEntity.$save();
        } else if (PrintReq != null && PrintReq != '' && PrintReq == 'Print Done') {
            var SOPPrintUpdateObject = PrintObj.$get({
                PrintReqD: parseInt(PrintReqID)
            });
            SOPPrintUpdateObject.PrintStatus = PrintReq;
            SOPPrintUpdateObject.$save();
        } else {
            if (SOPStatus == 'Approved') {
                var sqlupdate = 'update \"' + viewData.schemaName + '\".\"' + viewData.schemaName + '::' + viewData.cdsName + 'SOP\" set "State"=? where "SOPName"=? ';
                connSlect.executeUpdate(sqlupdate, "Obsolete", SOPName);
                connSlect.commit();
            }
            connSlect.close();
            SOPUpdateObject.Comments = Cmmnts;
            SOPUpdateObject.Status = SOPStatus;
            //SOPUpdateObject.CreatedDate = new Date();
            SOPUpdateObject.UserID = SessionUser;
            if (SOPUpdateObject.Status == 'Request For Change' || SOPUpdateObject.Status == 'Reviewed') {
                SOPUpdateObject.ReviewedBy = SessionUser;
                SOPUpdateObject.ReviewedDate = new Date();
            } else if (SOPUpdateObject.Status == 'Approved') {
                SOPUpdateObject.ApprovedBy = SessionUser;
                SOPUpdateObject.ApprovedDate = new Date();
            }
            SOPUpdateObject.$save();
            var AttachHistoryObj = XSDS.$importEntity(viewData.schemaName, viewData.cdsName + "SOPHistory", {
                SOPHistoryID: {
                    $key: "\"" + viewData.schemaName + "\".\"" + viewData.schemaName + ".sequence::SOPAttachmentsHistory\""
                }
            });
            var attachHisObject = {};
            attachHisObject.FileName = SOPUpdateObject.FileName;
            attachHisObject.FileType = SOPUpdateObject.FileType;
            attachHisObject.FileData = SOPUpdateObject.FileData;
            attachHisObject.Comments = Cmmnts;
            attachHisObject.Status = SOPStatus;
            attachHisObject.CreatedDate = SOPUpdateObject.CreatedDate;
            attachHisObject.ModifiedDate = new Date();
            attachHisObject.UserID = SessionUser;
            attachHisObject.SOPID = SOPUpdateObject.SOPAttachmentsID;
            var newHisEntity = new AttachHistoryObj(attachHisObject);
            newHisEntity.$save();
        }
        $.response.status = $.net.http.CREATED;
        responseBody = responseBody + JSON.stringify("File uploaded successfully. ");
        $.response.setBody(PrintReq + responseBody + "Success");
    }
} catch (exception) {
    responseBody = responseBody + 'PARAMETER= 2 and Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}