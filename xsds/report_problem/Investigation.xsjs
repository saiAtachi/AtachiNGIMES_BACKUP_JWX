var responseBody = "";
var appReqFrom = "";
var responseMsg = 'responseMsg';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var RcaCheckListDataObject = "";
var SummaryInsertObject = "";
var RcaFactorObject = "";

function insertProblemReport() {
    var rcaName = viewData.rcaName;
    var RcaSumTF = viewData.RcaSumTF;
    var chckBox0 = viewData.chckBox0;
    var chckBox1 = viewData.chckBox1;
    var chckBox2 = viewData.chckBox2;
    var chckBox3 = viewData.chckBox3;
    var chckBox4 = viewData.chckBox4;
    var chckLItm0 = viewData.CLI0;
    var chckLItm1 = viewData.CLI1;
    var chckLItm2 = viewData.CLI2;
    var chckLItm3 = viewData.CLI3;
    var chckLItm4 = viewData.CLI4;
    var chckLname0 = viewData.CLN0;
    var chckLname1 = viewData.CLN1;
    var chckLname2 = viewData.CLN2;
    var chckLname3 = viewData.CLN3;
    var chckLname4 = viewData.CLN4;
    var RcaName = RcaFactorObject.$get({
        Name: rcaName
    });
    var temp_resp = '';
    var temp_ticketId = '';
    var checkboxInsertObject = {};
    checkboxInsertObject.RcaName = RcaFactorObject.$get({
        Name: rcaName
    });
    checkboxInsertObject.RcaChecklist1 = chckLItm0;
    checkboxInsertObject.RcaChecklist2 = chckLItm1;
    checkboxInsertObject.RcaChecklist3 = chckLItm2;
    checkboxInsertObject.RcaChecklist4 = chckLItm3;
    checkboxInsertObject.RcaChecklist5 = chckLItm4;
    checkboxInsertObject.ProblemId = ProblemId;
    var newHistoryEntity = new RcaCheckListDataObject(checkboxInsertObject);
    newHistoryEntity.$save();
    var summryInsertObject = {};
    summryInsertObject.RcaName = RcaFactorObject.$get({
        Name: rcaName
    });
    summryInsertObject.RcaSummary = RcaSumTF;
    var newHistoryEntity = new SummaryInsertObject(summryInsertObject);
    newHistoryEntity.$save();
    $.response.setBody(temp_resp);
}
try {
    var btnClickd = 'InvestigationInsert';
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var rcaName = viewData.racName;
    responseMsg = responseMsg + ': 2';
    var ProblemId = viewData.ProblemId;
    var rcaCheckList = viewData.rcaCheckData;
    var RcaSummaryData = viewData.RcaSummary;
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    RcaCheckListDataObject = XSDS.$importEntity(schemaName, cdsName + "RcaChecklist", {
        ChecklistID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::RcaCheckList\""
        }
    });
    SummaryInsertObject = XSDS.$importEntity(schemaName, cdsName + "RcaSummary", {
        SummaryID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::RcaSummary\""
        }
    });
    RcaFactorObject = XSDS.$importEntity(schemaName, cdsName + "RcaFactor", {}, {
        $schemaName: schemaName
    });
    var query = RcaCheckListDataObject.$query().$where((RcaCheckListDataObject.RcaName.Name.$eq(rcaName)).$and(RcaCheckListDataObject.ProblemId.$eq(ProblemId)));
    var result = query.$execute();
    if (result.length > 0) {
        var Keydata = result[0].ChecklistID;
        var RcaChecklistupdate = RcaCheckListDataObject.$get({
            ChecklistID: Keydata
        });
        RcaChecklistupdate.RcaName = RcaFactorObject.$get({
            Name: rcaName
        })
        RcaChecklistupdate.RcaSummary = RcaSummaryData;
        RcaChecklistupdate.RcaChecklist1 = rcaCheckList;
        RcaChecklistupdate.RcaChecklist2 = 'NoData';
        RcaChecklistupdate.RcaChecklist3 = 'NoData';
        RcaChecklistupdate.RcaChecklist4 = 'NoData';
        RcaChecklistupdate.RcaChecklist5 = 'NoData';
        RcaChecklistupdate.RcaSummary = RcaSummaryData;
        RcaChecklistupdate.ProblemId = ProblemId;
        RcaChecklistupdate.$save();
    } else {
        var checkboxInsertObject = {};
        checkboxInsertObject.RcaName = RcaFactorObject.$get({
            Name: rcaName
        });
        checkboxInsertObject.RcaChecklist1 = rcaCheckList;
        checkboxInsertObject.RcaChecklist2 = 'NoData';
        checkboxInsertObject.RcaChecklist3 = 'NoData';
        checkboxInsertObject.RcaChecklist4 = 'NoData';
        checkboxInsertObject.RcaChecklist5 = 'NoData';
        checkboxInsertObject.RcaSummary = RcaSummaryData;
        checkboxInsertObject.ProblemId = ProblemId;
        var newHistoryEntity = new RcaCheckListDataObject(checkboxInsertObject);
        newHistoryEntity.$save();
    }
    responseMsg = result.length + rcaName + ProblemId + responseMsg + "responseMsg 11234: ";
    $.response.setBody(JSON.stringify(responseMsg));
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}