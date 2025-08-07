sap.ui.jsview("problem.base.designer.operation.operation_modification", {
    getControllerName: function() {
        return "problem.base.designer.operation.operation_modification";
    },
    createContent: function(oController) {
        var operationNameCombo = null;
        var operationNameComboLebel = null;
        var operationDescLabel = null;
        var operationDescTF = null;
        var createOperationButton = null;
        var deleteOperationButton = null;
        operationNameFlag = true;
        operationDescTFFlag = true;
        createOperationComponents();
        setLayouts();
        if (objectKeyGlobal != 'Operation') {
            operationNameValue = objectKeyGlobal;
            operationNameCombo.setValue(operationNameValue);
            try {
                operationNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                OperationName: objectKeyGlobal
            };
        }
        // this function is use to create Operation components 
        function createOperationComponents() {
            operationNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    operationNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", "Operation Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.length > ValidationLimits.ATA_128_OPR_OPR_NAME_MAX_LENGTH)
                    	mbox("ERROR", "Operation Name", ValidationMessages.ATA_0040_OPR_NAME_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        operationNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "problem.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            operationNameCombo.setPlaceholder("Enter Operation Name");
            operationNameCombo.setEditable(true);
            operationNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctOperation>OperationName}"
            });
            // this variable is use to create Label for  Operation Name.
            operationNameComboLebel = new sap.ui.commons.Label({
                text: "Operation Name:",
                required: true,
                labelFor: "operationNameCombo"
            });
            // this variable is use to create Label for  Operation Description.
            operationDescLabel = new sap.ui.commons.Label({
                text: "Operation Desc:",
                labelFor: "operationDescTF"
            });
            // this variable is use to create text field for  Operation Description.
            operationDescTF = new sap.ui.commons.TextField({
                change: function() {
                    operationDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_129_OPR_OPR_DESC_MAX_LENGTH) 
                    	mbox("ERROR", "Operation Description", ValidationMessages.ATA_0041_OPR_DESC_LEVEL_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", "Equipment Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        operationDescTFFlag = true;
                    }
                }
            });
            operationDescTF.setPlaceholder("Enter Operation Description");
            operationDescTF.setTooltip("This field must be Alpha Numeric");
            // Create Operation / modify Operation button.
            createOperationButton = new sap.ui.commons.Button({
                text: "Add / Modify Operation",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createOperation
            });
            // Delete Operation button.
            deleteOperationButton = new sap.ui.commons.Button({
                text: "Remove Operation",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteOperation
            });
            // this function is use to load data into Operation name combo box.
            operationNameCombo.attachChange(function() {
                selectedOperationName = operationNameCombo.getValue();
                console.log("selectedCombo-" + selectedOperationName);
                singleOperationModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Operation";
                oAttributeMapData.Condition = [{
                    ColumnName: "OperationName",
                    Value: selectedOperationName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName    = cdsName;

                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data != "") {
                            singleOperationModel.setData({
                                operationValues: data[0]
                            });
                            console.log('singleOperationModel-' + singleOperationModel.getJSON());
                            sap.ui.getCore().setModel(singleOperationModel, "singleOperationModel");
                            operationDescTF.bindValue("singleOperationModel>/operationValues/OperationDescription");
                        } else {
                            operationDescTF.setValue("");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) 
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        // this function is use to verify input field 
        function verifyInputField() {
            if (!operationNameFlag || operationNameCombo.getValue() == '') {
                operationNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Operation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!operationDescTFFlag) {
                operationDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create or modify operation 
        function createOperation() {
            var createJSONData = {};
            var data = {};
            var operationName = operationNameCombo.getValue().trim();
            objectKeyGlobal = operationName;
            if (verifyInputField()) {
                data.OperationName = operationName;
                data.OperationDescription = operationDescTF.getValue();
                createJSONData.EntityName = "Operation";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    OperationName: operationName
                };
                ENTITY_BASED_KEY = createJSONData.KeyData;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName    = cdsName;
                
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createJSONData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshOperation();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1)
                        	ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to delete Operation
        function deleteOperation() {
            var deleteJSONData = {};
            var operationName = operationNameCombo.getValue();
            objectKeyGlobal = operationName;
            deleteJSONData.EntityName = "Operation";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                OperationName: operationName
            };
            ENTITY_BASED_KEY = deleteJSONData.KeyData;
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(deleteJSONData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    refreshOperation();
                    operationNameCombo.setValue("");
                    operationDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //this function is use to refresh Operation
        function refreshOperation() {
            var viewData = {};
            viewData.EntityName = "Operation";
            viewData.Projection = {
                OperationName: true
            };
            viewData.OrderBy = [{
                ColumnName: "OperationName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;

            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    var operationModel = new sap.ui.model.json.JSONModel();
                    operationModel.setData({
                        operationRows: response
                    });
                    sap.ui.getCore().setModel(operationModel, "operationModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of operation ui
        function setLayouts() {
            operationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['160px', '160px', '150px', '150px', '50px']
            });
            operationModificationLayout.createRow(operationNameComboLebel, operationNameCombo);
            operationModificationLayout.createRow(operationDescLabel, operationDescTF);
            operationModificationLayout.createRow(createOperationButton, deleteOperationButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            operationModificationLayout.createRow(serverResponseMLC);
        }
        return operationModificationLayout;
    }
});