sap.ui.controller("problem.problem", {
    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf reportproblem.login
     */
    //	onInit: function() {
    //
    //	},
    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf reportproblem.login
     */
    //	onBeforeRendering: function() {
    //
    //	},
    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf reportproblem.login
     */
    //	onAfterRendering: function() {
    //
    //	},
    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf reportproblem.login
     */
    //	onExit: function() {
    //
    //	}
    submitProblem: function(problemDescriptionTF, problemDetailsTF, problemTypeDropDown, priorityDropDown, problemCommentsTF) {
        var problemDescription = problemDescriptionTF.getValue();
        var problemComments = problemCommentsTF.getValue();
        var problemDetails = problemDetailsTF.getValue();
        var problemType = problemTypeDropDown.getValue();
        var priority = priorityDropDown.getValue();
        var buttonClicked = 'submitProblem';
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var problemUrl = '/'+schemaPackName+'/xsds/report_problem/InsertReportProblem.xsjs?';
        problemUrl = addURLParams(problemUrl, 'problemDescription', problemDescription);
        problemUrl = addURLParams(problemUrl, 'problemDetails', problemDetails);
        problemUrl = addURLParams(problemUrl, 'problemType', problemType);
        problemUrl = addURLParams(problemUrl, 'priority', priority);
        problemUrl = addURLParams(problemUrl, 'sessionUserId', sessionUserId);
        problemUrl = addURLParams(problemUrl, 'buttonClicked', buttonClicked);
        problemUrl = addURLParams(problemUrl, 'attchArr', attchArr);
        problemUrl = addURLParams(problemUrl, 'problemComments', problemComments);
        problemUrl = addURLParams(problemUrl, 'schemaName', schemaPackName);
        problemUrl = addURLParams(problemUrl, 'cdsName', cdsName);
        //alert('Test 2');
        $.ajax({
            url: problemUrl,
            method: 'GET',
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            async: false,
            success: function(response) {
                //console.log("Entered into Success "+response);
                //mbox("Entered into Success.. ");
                if (response != null && response != undefined && response != '') {
                    //console.log("Inside the response if");
                    returnedID = response;
                    //console.log("Inside returnedID ",returnedID);
                    //mbox("INFO response"+response);
                    return returnedID;
                } else {
                    return "No Value Returned";
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(jqXHR.responseText);
                }
            }
        });
        return returnedID;
    },
    attachHistory: function() {
        var viewData = {};
        viewData.EntityName = "TempAttachments";
        viewData.Match = {
            SessionUserId: sessionUserId
        };
        viewData.OrderBy = [{
            ColumnName: "AttachmentID",
            Desc: true
        }];
        viewData.Projection = {
            FileName: true,
            FileType: true,
            AttachmentID: true
        };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQuerySumService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData),
            dataType: "json",
            async: false,
            success: function(attachData) {
                if (attachData != null) {
                    attchArr = null;
                    attchArr = attachData;
                    var conModel = new sap.ui.model.json.JSONModel();
                    conModel.setData({
                        rows: attachData,
                        attachemntsCols: attachemntsCols
                    });
                    attachTable.setModel(conModel);
                    attachTable.bindAggregation("columns", "/attachemntsCols/cols1", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        var bindwidth = oContext.getProperty("width");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            width: bindwidth,
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    attachTable.bindRows("/rows");
                    return attachTable;
                } else {
                    ServerResponse.setText("Attachments Not Available.");
                }
            },
            error: function(response) {
                //console.log("Request Failed==>",response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            }
        });
    },
    deleteAttachment: function() {
        var buttonClicked = 'DeleteAttachment';
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var problemUrl = '/'+schemaPackName+'/xsds/report_problem/InsertReportProblem.xsjs?';
        problemUrl = addURLParams(problemUrl, 'slctdId', slctdId);
        problemUrl = addURLParams(problemUrl, 'buttonClicked', buttonClicked);
        problemUrl = addURLParams(problemUrl, 'schemaName', schemaPackName);
        problemUrl = addURLParams(problemUrl, 'cdsName', cdsName);
        $.ajax({
            url: problemUrl,
            method: 'GET',
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            async: false,
            success: function(response) {
                //console.log("Entered into Success "+response);
                //mbox("Entered into Success.. ");
                if (response != null && response != undefined && response != '') {
                    //console.log("response in delete: ",response);
                } else {
                    return "No Value Returned";
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(jqXHR.responseText);
                }
            }
        });
    },
    deleteAttachmentviews: function() {
        var buttonClicked = 'Delete';
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var problemUrl = '/'+schemaPackName+'/xsds/report_problem/InsertReportProblem.xsjs?';
        problemUrl = addURLParams(problemUrl, 'SessionUserId', sessionUserId);
        //viewData.Match = {SessionUserId : sessionUserId};
        problemUrl = addURLParams(problemUrl, 'buttonClicked', buttonClicked);
        problemUrl = addURLParams(problemUrl, 'schemaName', schemaPackName);
        problemUrl = addURLParams(problemUrl, 'cdsName', cdsName);
        $.ajax({
            url: problemUrl,
            method: 'GET',
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            async: false,
            success: function(response) {
                if (response != null && response != undefined && response != '') {
                    //console.log("response in delete: ",response);
                } else {
                    return "No Value Returned";
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(jqXHR.responseText);
                }
            }
        });
    },
    deactiveteButton: function(buttonName1, buttonName2, buttonName3, buttonName4) {
        buttonName1.setEnabled(false);
        if (buttonName2 != null && buttonName2 != '' && buttonName2 != undefined) {
            buttonName2.setEnabled(false);
        }
        if (buttonName3 != null && buttonName3 != '' && buttonName3 != undefined) {
            buttonName3.setEnabled(false);
        }
        if (buttonName4 != null && buttonName4 != '' && buttonName4 != undefined) {
            buttonName4.setEnabled(false);
        }
    },
    activeteButton: function(buttonName1, buttonName2, buttonName3, buttonName4) {
        buttonName1.setEnabled(true);
        if (buttonName2 != null && buttonName2 != '' && buttonName2 != undefined) {
            buttonName2.setEnabled(true);
        }
        if (buttonName3 != null && buttonName3 != '' && buttonName3 != undefined) {
            buttonName3.setEnabled(true);
        }
        if (buttonName4 != null && buttonName4 != '' && buttonName4 != undefined) {
            buttonName4.setEnabled(true);
        }
    },
    validatingFields1: function(problemDescriptionTF, problemDetailsTF, FileUpType, uploadURL, problemCommentsTF) {
        var problemDescription = problemDescriptionTF.getValue().trim();
        var problemComments = problemCommentsTF.getValue().trim();
        var problemDetails = problemDetailsTF.getValue();
        var alertMsg = '';
        var existEmptyFields = false;
        var fileType = '';
        var upldurl = uploadURL;
        fileType = FileUpType;
        console.log('upldurl', upldurl);
        
        if (problemDescription == null || problemDescription == '' || problemDescription == undefined) {
            problemDescriptionTF.setValueState(sap.ui.core.ValueState.Error);
            alertMsg = 'Problem Description.\n';
            existEmptyFields = true;
        }
        if (problemComments == null || problemComments == '' || problemComments == undefined) {
            problemCommentsTF.setValueState(sap.ui.core.ValueState.Error);
            alertMsg = 'Problem Comments.\n';
            existEmptyFields = true;
        }
        if (problemDetails == null || problemDetails == '' || problemDetails == undefined) {
            problemDetailsTF.setValueState(sap.ui.core.ValueState.Error);
            if (alertMsg != null && alertMsg != '' && alertMsg != undefined) {
                alertMsg = alertMsg + 'Problem Details.\n';
            } else {
                alertMsg = 'Problem Details.';
            }
            existEmptyFields = true;
        }
       
        if (existEmptyFields) {
            mbox("ERROR", "Required Following Fields.", alertMsg);
            return false;
        } else {
            return true;
        }
    },
    validatingFields: function(problemDescriptionTF, problemDetailsTF, FileUpType, uploadURL, problemCommentsTF) {
        var problemDetails = problemDetailsTF.getValue();
        var problemDescription = problemDescriptionTF.getValue().trim();
        var problemComments = problemCommentsTF.getValue().trim();
        var alertMsg = '';
        var existEmptyFields = false;
        var fileType = '';
        var upldurl = uploadURL;
        fileType = FileUpType;
        console.log('upldurl', upldurl);
       
        if (problemDetails == null || problemDetails == '' || problemDetails == undefined) {
            problemDetailsTF.setValueState(sap.ui.core.ValueState.Error);
            
            mbox("ERROR", "Required Following Field.", "ProblemDetails should not empty");
            return false;
        } else if (problemDescription == null || problemDescription == '' || problemDescription == undefined) {
            problemDescriptionTF.setValueState(sap.ui.core.ValueState.Error);
            mbox("ERROR", "Required Following Field.", "ProblemDescription should not empty");
            return false;
        } else if (problemComments == null || problemComments == '' || problemComments == undefined) {
            problemCommentsTF.setValueState(sap.ui.core.ValueState.Error);
           
            mbox("ERROR", "Required Following Field.", "problemComments should not empty");
            return false;
        }
        
        else {
            return true;
        }
    }
});

function addURLParams(url, paranName, paramValue) {
    url = url + paranName + '=' + paramValue + '&';
    return url;
}