function iterateArray(conObj, inputObj) {
    $.trace.debug("$$$$$$$$$$$$$$3");
    for (var index = 0; index < inputObj.Value.length; index++) {
        if (conObj === null) {
            conObj = EntityObject.$field(inputObj.ColumnName).$eq(inputObj.Value[index]);
            $.trace.debug("$$$$$$$$$$$$$$4");
        } else {
            conObj = conObj.$or(EntityObject.$field(inputObj.ColumnName).$eq(inputObj.Value[index]));
            $.trace.debug("$$$$$$$$$$$$$$5");
        }
    }
    return conObj;
}
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var condition = viewData.Condition;
        var orderBy = viewData.OrderBy;
        var projection = viewData.Projection;
        
        var schemaName = viewData.schemaName;
        var cdsName    = viewData.cdsName;
        
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName + sEntityName, {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntityQuery = EntityObject.$query();
                responseBody = responseBody + "condition";
                if (condition !== undefined && condition !== null) {
                    var conObj = null;
                    var flag = true;
                    for (var cond in condition) {
                        if (condition[cond].ConType === "like") conObj = EntityObject.$field(condition[cond].ColumnName).$like(condition[cond].Value);
                        else {
                            if (flag) {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                    $.trace.debug("$$$$$$$$$$$$$$1");
                                } else {
                                    conObj = EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value);
                                    $.trace.debug("$$$$$$$$$$$$$$2");
                                }
                                flag = false;
                            } else if (condition[cond].ConType === "or") {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                } else {
                                    conObj = conObj.$or(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                                }
                            } else {
                                if (condition[cond].Value instanceof Array) {
                                    conObj = iterateArray(conObj, condition[cond]);
                                } else {
                                    conObj = conObj.$and(EntityObject.$field(condition[cond].ColumnName).$eq(condition[cond].Value));
                                }
                            }
                        }
                    }
                    responseBody = responseBody + "$where";
                    oEntityQuery = oEntityQuery.$where(conObj);
                }
                if (orderBy !== undefined && orderBy !== null) {
                    oEntityQuery = oEntityQuery.$order(orderBy);
                }
                if (projection !== undefined && projection !== null) {
                    oEntityQuery = oEntityQuery.$project(projection);
                } else {
                    oEntityQuery = oEntityQuery.$defaultProject();
                }
                responseBody = responseBody + "BeforeExecute";
                var oEntity = oEntityQuery.$execute();
                $.trace.debug("Final Result=" + JSON.stringify(oEntity));
                if (oEntity === {}) {
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify({}));
                } else {
                    $.response.status = $.net.http.OK;
                    $.response.setBody(JSON.stringify(oEntity));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}