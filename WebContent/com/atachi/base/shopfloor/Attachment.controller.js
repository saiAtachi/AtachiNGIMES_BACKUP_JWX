sap.ui.controller("com.atachi.base.shopfloor.Attachment", {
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
    attachHistory: function() {
        var viewData = {};
        viewData.EntityName = "TempAttachments";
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
            url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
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
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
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
    validatingFields: function(problemDescriptionTF, problemDetailsTF, FileUpType, uploadURL, problemCommentsTF) {
        var problemDescription = problemDescriptionTF.getValue().trim();
        console.log('problemCommentsTF in validatingFields ', problemCommentsTF.getValue());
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
    }
});

function addURLParams(url, paranName, paramValue) {
    url = url + paranName + '=' + paramValue + '&';
    return url;
}