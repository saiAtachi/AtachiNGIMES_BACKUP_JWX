sap.ui.controller("problem.solution", {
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
    submitProblem: function(problemDescriptionTF, problemDetailsTF, problemCommentsTF, statusDropDown, priorityDropDown, solutionNumberTF, applicableServersDD) {
        var oR = sap.ui.getCore().byId("serverResponseTVSolutionView");
        var problemDescription = problemDescriptionTF.getValue().trim();
        console.log('problemDetailsTF in submitProblem1   1221', problemDetailsTF.getValue());
        var problemComments = problemCommentsTF.getValue().split("'").join("''");
        var problemDetails = problemDetailsTF.getValue();
        var solutionNumber = solutionNumberTF.getValue();
        var status = statusDropDown.getValue();
        var priority = priorityDropDown.getValue();
        var applicableServersDropDown = applicableServersDD.getValue();
        var buttonClicked = 'submitSolution';
        var problemUrl = '/' + schemaPackName + '/xsds/report_problem/InsertReportProblem.xsjs?';
        problemUrl = addURLParams(problemUrl, 'buttonClicked', buttonClicked);
        console.log("problemDescription", problemDescription);
        console.log("problemDetails", problemDetails);
        console.log("solutionNumber", solutionNumber);
        console.log("problemComments", problemComments);
        console.log("sessionUserId", sessionUserId);
        console.log("status", status);
        console.log("priority", priority);
        console.log("applicableServersDropDown", applicableServersDropDown);
        var viewData = {};
        viewData.problemDescription = problemDescription;
        viewData.problemDetails = problemDetails;
        viewData.solutionNumber = solutionNumber;
        viewData.problemComments = problemComments;
        viewData.sessionUserId = sessionUserId;
        viewData.status = status;
        viewData.priority = priority;
        viewData.ApplicableServers = applicableServersDropDown;
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        var returnedID = null;
        $.ajax({
            method: 'POST',
            url: problemUrl,
            contentType: "application/json",
            data: JSON.stringify(viewData),
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            async: false,
            success: function(response) {
                console.log("Entered into Success " + response);
               
                returnedID = response;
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
        var problemUrl = '/' + schemaPackName + '/xsds/report_problem/InsertReportProblem.xsjs?';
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
                
                if (response != null && response != undefined && response != '') {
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
    validatingFields1: function(problemDescriptionTF, problemDetailsTF, FileUpType, uploadURL, problemCommentsTF, solutionNumberTF) {
        var problemDescription = problemDescriptionTF.getValue().trim();
        console.log('In validating', problemDescription.length);
        console.log('problemCommentsTF in validatingFields ', problemCommentsTF.getValue());
        var problemComments = problemCommentsTF.getValue().trim();
        var problemDetails = problemDetailsTF.getValue();
        var solutionNumber = solutionNumberTF.getValue();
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
        if (problemDescription != null && problemDescription != '' && problemDescription != undefined) {
            console.log('problemDescription.length', problemDescription.length);
            var temp = problemDescription.length;
            if (temp > 4500) {
                mbox("ERROR", "Description Field Length", "Description Length must be less than 5000 charectors.");
                return false;
            }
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
        if (solutionNumber == null || solutionNumber == '' || solutionNumber == undefined) {
            solutionNumberTF.setValueState(sap.ui.core.ValueState.Error);
            if (alertMsg != null && alertMsg != '' && alertMsg != undefined) {
                alertMsg = alertMsg + 'Solution Number.\n';
            } else {
                alertMsg = 'Solution Number.';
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
    validatingFields: function(problemDescriptionTF, problemDetailsTF, FileUpType, uploadURL, problemCommentsTF, solutionNumberTF) {
        var problemDetails = problemDetailsTF.getValue();
        var solutionNumber = solutionNumberTF.getValue();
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
           
            mbox("ERROR", "Required Following Field.", "Ticket ID should not empty");
            return false;
        } else if (solutionNumber == null || solutionNumber == '' || solutionNumber == undefined) {
            solutionNumberTF.setValueState(sap.ui.core.ValueState.Error);
            mbox("ERROR", "Required Following Field.", "Solution Number should not empty");
            return false;
        } else if (problemDescription == null || problemDescription == '' || problemDescription == undefined) {
            problemDescriptionTF.setValueState(sap.ui.core.ValueState.Error);
            mbox("ERROR", "Required Following Field.", "Solution Description should not empty");
            return false;
        } else if (problemComments == null || problemComments == '' || problemComments == undefined) {
            problemCommentsTF.setValueState(sap.ui.core.ValueState.Error);
            mbox("ERROR", "Required Following Field.", "Solution Comments should not empty");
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