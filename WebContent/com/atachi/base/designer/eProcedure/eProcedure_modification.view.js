sap.ui.jsview("com.atachi.base.designer.eProcedure.eProcedure_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.eProcedure.eProcedure_modification";
    },
    createContent: function(oController) {
        var eProcedureNameCombo = null;
        var eProcedureNameComboLebel = null;
        var eProcedureTypeLabel = null;
        var eProcedureTypeTF = null;
        var operationLabel = null;
        var operationDropBox = null;
        var enforcementLabel = null;
        var enforcementCombo = null;
        var createEProcedureButton = null;
        var deleteEProcedureButton = null;
        eProcedureNameFlag = true;
        eProcedureTypeTFFlag = true;
        createEProcedureComponents();
        setLayouts();
        if (objectKeyGlobal != 'EProcedure') {
            eProcedureNameValue = objectKeyGlobal;
            eProcedureNameCombo.setValue(eProcedureNameValue);
            try {
                eProcedureNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                EProcedureName: objectKeyGlobal
            };
        }
        //create eProcedure components.
        function createEProcedureComponents() {
            eProcedureNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    eProcedureNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "EProcedure Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_161_EPROCEDURE_NAME_MAX_LENGTH) mbox("ERROR", "EProcedure Name", ValidationMessages.ATA_0075_EPROCEDURE_NAME_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "EProcedure Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "EProcedure Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        eProcedureNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            eProcedureNameCombo.setPlaceholder("Enter EProcedure Name");
            eProcedureNameCombo.setTooltip("This field should be Alphabet");
            eProcedureNameCombo.setEditable(true);
            eProcedureNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctEProcedure>EProcedureName}"
            });
            eProcedureNameComboLebel = new sap.ui.commons.Label({
                text: "EProcedure Name:",
                required: true,
                labelFor: "eProcedureNameCombo"
            });
            eProcedureTypeLabel = new sap.ui.commons.Label({
                text: "EProcedure Type:",
                labelFor: "eProcedureTypeTF"
            });
            // create eProcedure Type text field.
            eProcedureTypeTF = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8,
                change : function (){
                	if(eProcedureTypeTF.getValue()!="Select"){
                		eProcedureTypeTF.setValueState(sap.ui.core.ValueState.Success);
                		return true;
                	}
                }
            });
            eProcedureTypeTF.setPlaceholder("Select EProcedure Type");
            eProcedureTypeTF.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; index < EPROCEDURE_TYPE_CONSTANT.length; index++) eProcedureTypeTF.addItem(new sap.ui.core.ListItem({
                text: EPROCEDURE_TYPE_CONSTANT[index]
            }));
            eProcedureTypeTF.setPlaceholder("Enter EProcedure Type");
            eProcedureTypeTF.setTooltip("This field must be Alpha Numeric");
            enforcementLabel = new sap.ui.commons.Label({
                text: "Select Enforcement:",
                required: true,
                labelFor: "enforcementCombo"
            });
            enforcementCombo = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8,
                change : function(){
                	if(enforcementCombo.getValue()!="Select"){
                		enforcementCombo.setValueState(sap.ui.core.ValueState.Success);
                		return true;	
                	}
                }
            });
            enforcementCombo.setPlaceholder("Select Enforcement");
            enforcementCombo.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; index < ENFORCEMENT_CONSTANT.length; index++) enforcementCombo.addItem(new sap.ui.core.ListItem({
                text: ENFORCEMENT_CONSTANT[index]
            }));
            // this variable is use to create label for reasonCodes select operation.
            operationLabel = new sap.ui.commons.Label({
                text: "Select Operation:",
                labelFor: "operationsDropbox"
            });
            // this variable is use to create reasonCodes select dropdownbox.
            operationDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 8,
                change : function (){
                	if(operationDropBox.getValue()!="Select"){
                		if(operationDropBox.getValue()!="Select"){
                			operationDropBox.setValueState(sap.ui.core.ValueState.Success);
                    		return true;	
                		}
                	}
                }
            });
            operationDropBox.addItem(new sap.ui.core.ListItem({text: "Select"}));
            operationDropBox.setPlaceholder("Select Operation");
            var operationTemplate = new sap.ui.core.ListItem({
                text: "{operationNameList>OperationName}"
            });
            var operationComboModel = new sap.ui.model.json.JSONModel();
            
            
            //this view is use to load the ReasonCode data.	
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Operation";
            oAttributeMapData.Condition = [];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(oAttributeMapData),
                dataType	: "json",
                beforeSend	: function(data) {sap.ui.core.BusyIndicator.show(0);},
                complete	: function(data) {sap.ui.core.BusyIndicator.hide();},
                success		: function(data) {
                	
                    operationComboModel.setData({operationNameList: data});
                    console.log('cols-' + operationComboModel.getJSON());
                    sap.ui.getCore().setModel(operationComboModel, "operationNameList");
                    operationDropBox.bindItems("operationNameList>/operationNameList", operationTemplate);
                    operationDropBox.addItem(new sap.ui.core.ListItem({text: "Select"}));
                    console.log('values binded');
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
           
            createEProcedureButton = new sap.ui.commons.Button({
                text: "Add / Modify EProcedure",
                style: sap.ui.commons.ButtonStyle.Accept,
                press : createEProcedure
               
            });
            // Delete EProcedure button
            deleteEProcedureButton = new sap.ui.commons.Button({
                text: "Delete EProcedure",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteEProcedure
            });
            // create eProcedure name Components.
            eProcedureNameCombo.attachChange(function() {
                selectedEProcedureName = eProcedureNameCombo.getValue();
                console.log("selectedCombo-" + selectedEProcedureName);
                singleEProcedureModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "EProcedure";
                oAttributeMapData.Condition = [{
                    ColumnName: "EProcedureName",
                    Value: selectedEProcedureName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;

                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(oAttributeMapData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            console.log('singleWorkInsModel-' + data);
                            singleEProcedureModel.setData({
                                eProcedureValues: data[0]
                            });
                            console.log('singleEProcedureModel-' + singleEProcedureModel.getJSON());
                            sap.ui.getCore().setModel(singleEProcedureModel, "singleEProcedureModel");
                            eProcedureTypeTF.bindValue("singleEProcedureModel>/eProcedureValues/EProcedureType");
                            operationDropBox.bindValue("singleEProcedureModel>/eProcedureValues/Operations/OperationName");
                            enforcementCombo.bindValue("singleEProcedureModel>/eProcedureValues/Enforcement");
                        } else {
                            singleEProcedureModel.setData({
                                eProcedureValues: {}
                            });
                            eProcedureTypeTF.setValue("Select");
                            enforcementCombo.setValue("Select");
                            operationDropBox.setValue("Select");
                        }
                        
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }
        // this function is user to verify input field 
        function verifyInputField() {
            if (!eProcedureNameFlag || eProcedureNameCombo.getValue() == '') {
                eProcedureNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "EProcedure Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }else if (eProcedureTypeTF.getValue()=="Select"){
            	eProcedureTypeTF.setValueState(sap.ui.core.ValueState.Error);
            	 mbox("ERROR", "EProcedure Type", "Please Select The EProcedure Type");
                 return false;
            }else if (enforcementCombo.getValue()=="Select"){
            	enforcementCombo.setValueState(sap.ui.core.ValueState.Error);
            	 mbox("ERROR", "Enforcement", "Please Select The Enforcement");
                 return false;
            }else if (operationDropBox.getValue()=="Select"){
            	operationDropBox.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "Operation", "Please Select The Operation");
                return false;
            }else if (!eProcedureTypeTFFlag) {
                eProcedureTypeTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create eProcedure
        function createEProcedure() {
            var createJSONData = {};
            var data = {};
            var eProcedureName = eProcedureNameCombo.getValue().trim();
            objectKeyGlobal = eProcedureName;
            var operations = operationDropBox.getValue();
            if (verifyInputField()) {
                var oJSONEntityData = {
                    SubEntity: "Operation",
                    Key: {
                        OperationName: operations
                    }
                };
                data.Operations = oJSONEntityData;
                data.EProcedureName = eProcedureName;
                data.EProcedureType = eProcedureTypeTF.getValue();
                data.Enforcement = enforcementCombo.getValue();
                createJSONData.EntityName = "EProcedure";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    EProcedureName: eProcedureName
                };
                data.adminUserId = sessionUserId;
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;

                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        refreshEProcedure();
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
        // this function is use to delete eProcedure
        function deleteEProcedure() {
            var deleteJSONData = {};
            var eProcedureName = eProcedureNameCombo.getValue();
            objectKeyGlobal = eProcedureName;
            deleteJSONData.EntityName = "EProcedure";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                EProcedureName: eProcedureName
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/DeleteService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(deleteJSONData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    eProcedureTypeTF.setValue("");
                    refreshEProcedure();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to refresh eProcedure nodes.
        function refreshEProcedure() {
            var viewData = {};
            viewData.EntityName = "EProcedure";
            viewData.Projection = {
                EProcedureName: true
            };
            viewData.OrderBy = [{
                ColumnName: "EProcedureName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;

            $.ajax({
                type		: "POST",
                url			: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    var eProcedureModel = new sap.ui.model.json.JSONModel();
                    eProcedureModel.setData({
                        eProcedureRows: data
                    });
                    sap.ui.getCore().setModel(eProcedureModel, "eProcedureModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of eProcedure ui.
        function setLayouts() {
            eProcedureModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            eProcedureModificationLayout.createRow(eProcedureNameComboLebel, eProcedureNameCombo);
            eProcedureModificationLayout.createRow(eProcedureTypeLabel, eProcedureTypeTF);
            eProcedureModificationLayout.createRow(enforcementLabel, enforcementCombo);
            eProcedureModificationLayout.createRow(operationLabel, operationDropBox);
            eProcedureModificationLayout.createRow(createEProcedureButton, deleteEProcedureButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            eProcedureModificationLayout.createRow(serverResponseMLC);
        }
        return eProcedureModificationLayout;
    }
});