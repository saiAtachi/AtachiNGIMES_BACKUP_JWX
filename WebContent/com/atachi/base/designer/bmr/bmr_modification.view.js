sap.ui.jsview("com.atachi.base.designer.bmr.bmr_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.bmr.bmr_modification";
    },
    createContent: function(oController) {
        var bmrNameCombo      = null;
        var bmrNameComboLebel = null;
        var createBmrButton   = null;
        var deleteBmrButton   = null;
        var workFlowLabel     = null;
        bmrNameFlag           = true;
        serQuantityTFFlag     = true;
        var operationTemp     = null;
        createBmrComponents();
        setLayouts();
        if (objectKeyGlobal != 'Bmr') {
            bmrNameValue = objectKeyGlobal;
            try {
                console.log("Ok" + bmrNameValue);
                bmrNameCombo.setValue(bmrNameValue);
                bmrNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                BmrName: bmrNameValue
            };
        }
        // create bmr components.
        function createBmrComponents() {
            bmrNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    bmrNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) 
                    	mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0100_BMRNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "Bmr Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        bmrNameFlag = true;
                    }
                }
            });
            bmrNameCombo.setPlaceholder("Enter Bmr Name");
            bmrNameCombo.setTooltip("This field should be Alphabet");
            bmrNameCombo.setEditable(true);
            bmrNameComboLebel = new sap.ui.commons.Label({
                text: "Bmr Name:",
                required: true,
                labelFor: "bmrNameCombo"
            });
            // create bmr name Components.
            bmrNameCombo.attachChange(function() {
                var selectedBmrName = this.getValue();
                console.log("selectedCombo-" + selectedBmrName);
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Bmr";
                oAttributeMapData.Condition = [{
                    ColumnName: "BmrName",
                    Value: selectedBmrName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(oAttributeMapData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(returnValue) {
                        if (returnValue.length > 0) {
                            workFlowDropBox.setValue(returnValue[0].WorkFlowName);
                        } else workFlowDropBox.setValue("Select");
                        Disabled();
                    }
                });
            });
            
            createBmrButton = new sap.ui.commons.Button({
                text : "Add / Modify Bmr",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createBmr
            });
            
            // Delete App User button
            deleteBmrButton = new sap.ui.commons.Button({
                text : "Remove Bmr",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteBmr
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
            workFlowLabel = new sap.ui.commons.Label({
                text    : "Select WorkFlow:",
                labelFor: "workFlowDropBox"
            });
            workFlowDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8
            });
            workFlowDropBox.setPlaceholder("Select Workflow");
        }
        workflowIdTemplate = new sap.ui.core.ListItem({
            text: "{workflowunitRows>WorkflowName}"
        });

        function Loadworkflow() {
            var workFlowMapData = {};
            workFlowMapData.EntityName = "Workflow";
            workFlowMapData.OrderBy = [{
                ColumnName: "WorkflowName",
                Desc: false
            }];
            workFlowMapData.Projection = {
                WorkflowName: true
            };
            workFlowMapData.schemaName = schemaPackName;
            workFlowMapData.cdsName = cdsName;

            workFlowModel = new sap.ui.model.json.JSONModel();
            $.ajax({
                type			: "POST",
                url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType		: "application/json",
                data			: JSON.stringify(workFlowMapData),
                dataType		: "json",
                beforeSend		: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete		: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success			: function(data) {
                    console.log('>>>>>>' + data);
                    var obj = {};
                    obj.WorkflowName = "Select";
                    data.splice(0, 0, obj);
                    console.log("data issssss" + data.join());
                    if (data.length > 0) {
                        workFlowModel.setData({
                            workflowunitRows: data
                        });
                        sap.ui.getCore().setModel(workFlowModel, "workflowunitRows");
                        workFlowDropBox.bindItems("workflowunitRows>/workflowunitRows", workflowIdTemplate);
                    }
                }
            });
        }
        Loadworkflow();

        function Disabled() {
                var Drop = workFlowDropBox.getValue();
                if (Drop == "Select") {
                    workFlowDropBox.setEditable(true);
                } else {
                    workFlowDropBox.setEditable(true);
                }
            }
            // this function is use to verify input field
        function verifyInputField() {
                if (!bmrNameFlag || bmrNameCombo.getValue() == '') {
                    bmrNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Bmr Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                }else if (workFlowDropBox.getValue().trim() == "Select") {
               	 mbox("ERROR", "WorkFlow", "Please Select The WorkFlow");
                 return false;
            }
                return true;
            }
            // this function is use to create bmr
        function createBmr() {
                var workflowName = workFlowDropBox.getValue();
                var createJSONData = {};
                var data = {};
                var bmrName = bmrNameCombo.getValue();
                objectKeyGlobal = bmrName;
                if (verifyInputField()) {
                    data.BmrName = bmrName;
                    data.WorkFlowName = workflowName;
                    createJSONData.EntityName = "Bmr";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        BmrName: bmrName
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete		: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshBmrs();
                            //refreshActiveBmr();
                        }
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
            // this function is use to refresh bmr node
        function refreshBmrs() {
                var viewData = {};
                viewData.EntityName = "Bmr";
                viewData.Projection = {
                    BmrName: true
                };
                viewData.OrderBy = [{
                    ColumnName: "BmrName",
                    Desc: false
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;

                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(data) {
                        var bmrModel = new sap.ui.model.json.JSONModel();
                        bmrModel.setData({
                            bmrRows: data
                        });
                        sap.ui.getCore().setModel(bmrModel, "bmrModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to delete bmr
        function deleteBmr() {
            var createJSONData = {};
            var bmrName = bmrNameCombo.getValue();
            objectKeyGlobal = bmrName;
            if (verifyInputField()) {
                createJSONData.EntityName = "Bmr";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    BmrName: bmrName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(createJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete		: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshBmrs();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }

        function setLayouts() {
            bmrModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 4,
                widths: ['170px', '170px', '170px', '170px']
            });
            bmrModificationLayout.createRow(bmrNameComboLebel, bmrNameCombo);
            bmrModificationLayout.createRow(workFlowLabel, workFlowDropBox);
            bmrModificationLayout.createRow(createBmrButton, deleteBmrButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            bmrModificationLayout.createRow(serverResponseMLC);
        }
        return bmrModificationLayout;
    }
});