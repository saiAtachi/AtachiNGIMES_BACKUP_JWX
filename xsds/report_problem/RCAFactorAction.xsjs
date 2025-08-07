var responseBody = "";
var appReqFrom = "";
var responseMsg = 'responseMsg';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var btnClickd = 'InvestigationInsert';
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var rcaName = viewData.racName;
    responseMsg = responseMsg + ': 2';
    var ProblemId = viewData.ProblemId;
    var rcaCheckList = viewData.rcaCheckData;
    var RcaSummaryData = viewData.RcaSummary;
    var RcaFactorRAction = viewData.RecommendedAction;
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    var RCARecommendedAction = XSDS.$importEntity(schemaName, cdsName + "RcaRecommandedAction", {
        RCARID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::RcaRecommandedAction\""
        }
    });
    var RcaFactorObject = XSDS.$importEntity(schemaName, cdsName + "RcaFactor", {}, {
        $schemaName: schemaName
    });
    var RCARAObject = {};
    RCARAObject.ProblemId = ProblemId;
    RCARAObject.RcaName = RcaFactorObject.$get({
        Name: rcaName
    })
    RCARAObject.RecommendedAction = RcaFactorRAction;
    var newHistoryEntity = new RCARecommendedAction(RCARAObject);
    newHistoryEntity.$save();
    responseMsg = rcaName + ProblemId + responseMsg + "responseMsg 11234: " + " RCA Action: " + RcaFactorRAction;
    $.response.setBody(JSON.stringify(responseMsg));
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}