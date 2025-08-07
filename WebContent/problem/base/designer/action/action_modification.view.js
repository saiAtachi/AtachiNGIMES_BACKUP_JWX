sap.ui.jsview("problem.base.designer.action.action_modification", {
    getControllerName: function() {
        return "problem.base.designer.action.action_modification";
    },
    createContent: function(oController) {
        var actionNameCombo = null;
        var actionNameComboLebel = null;
        var actionDescLabel = null;
        var actionDescTF = null;
        var catL = null;
        var categoryDropDown = null;
        var createActionButton = null;
        var deleteActionButton = null;
        actionNameFlag = true;
        actionDescTFFlag = true;
        catL = new sap.ui.commons.Label({
            text: " Category:",
            labelFor: "categoryDropDown"
        });
        createActionComponents();
        setLayouts();
        if (objectKeyGlobal != 'Action') {
            actionNameValue = objectKeyGlobal;
            actionNameCombo.setValue(actionNameValue);
            try {
                actionNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                Name: objectKeyGlobal
            };
        }
        //create Action components.
        function createActionComponents() {
            actionNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    NameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') 
                    	mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) 
                    	mbox("ERROR", " Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) 
                    	mbox("ERROR", " Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        NameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "problem.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            actionNameCombo.setPlaceholder("Enter Action Name");
            actionNameCombo.setTooltip("This field should be Alphabet");
            actionNameCombo.setEditable(true);
            actionNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctAction>Name}"
            });
            actionNameComboLebel = new sap.ui.commons.Label({
                text: " Action Name:",
                required: true,
                labelFor: "actionNameCombo"
            });
            actionDescLabel = new sap.ui.commons.Label({
                text: " Action Desc:",
                labelFor: "actionDescTF"
            });
            // create Action Description text field.
            actionDescTF = new sap.ui.commons.TextField({
                change: function() {
                    DescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) 
                    	mbox("ERROR", " Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") 
                    	mbox("ERROR", " Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        actionDescTFFlag = true;
                    }
                }
            });
            
            var Category = new sap.ui.commons.ListBox({
                items: [
                    new sap.ui.core.ListItem({
                        text: "CAPA- CorrectiveAction"
                    }),
                    new sap.ui.core.ListItem({
                        text: "CAPA- PreventativeAction"
                    }),
                    new sap.ui.core.ListItem({
                        text: "CAPA- Corrective or PreventativeAction"
                    })
                ]
            });
            categoryDropDown = new sap.ui.commons.DropdownBox({
                tooltip: "Please Select Category.",
                displaySecondaryValues: false,
                "association:listBox": Category
            });
            // Create App/ modify  action button
            createActionButton = new sap.ui.commons.Button({
                text: "Add / Modify Action",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createAction
            });
            // Delete  button
            deleteActionButton = new sap.ui.commons.Button({
                text: "Remove Action",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteAction
            });
            // create Action name Components.
            actionNameCombo.attachChange(function() {
                selectedName = actionNameCombo.getValue();
                console.log("selectedCombo-" + selectedName);
                singleActionModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Action";
                oAttributeMapData.Condition = [{
                    ColumnName: "Name",
                    Value: selectedName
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
                            singleActionModel.setData({
                                actionValues: data[0]
                            });
                            console.log('singleActionModel-' + singleActionModel.getJSON());
                            sap.ui.getCore().setModel(singleActionModel, "singleActionModel");
                            actionDescTF.bindValue("singleActionModel>/actionValues/ActionDescription");
                            actionDescTF.setValue(data[0].Description);
                            categoryDropDown.setValue(data[0].Category);
                        } else {
                            actionDescTF.setValue("");
                            categoryDropDown.setValue("");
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
        // this function is user to verify input field 
        function verifyInputField() {
            if (!actionNameFlag || actionNameCombo.getValue() == '') {
                actionNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Action Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!actionDescTFFlag) {
                actionDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create action
        function createAction() {
            var createJSONData = {};
            var data = {};
            var actionName = actionNameCombo.getValue().trim();
            objectKeyGlobal = actionName;
            if (verifyInputField()) {
                data.Name = actionName;
                data.Description = actionDescTF.getValue();
                data.Category = categoryDropDown.getValue();
                createJSONData.EntityName = "Action";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    Name: actionName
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
                        refreshAction();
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
        // this function is use to delete action
        function deleteAction() {
            var deleteJSONData = {};
            var actionName = actionNameCombo.getValue();
            objectKeyGlobal = actionName;
            deleteJSONData.EntityName = "Action";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                Name: actionName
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
                    refreshAction();
                    actionNameCombo.setValue("");
                    actionDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        //this function is use to refresh Action
        function refreshAction() {
            var viewData = {};
            viewData.EntityName = "Action";
            viewData.Projection = {
                Name: true
            };
            viewData.OrderBy = [{
                ColumnName: "Name",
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
                    var actionModel = new sap.ui.model.json.JSONModel();
                    actionModel.setData({
                        actionRows: response
                    });
                    sap.ui.getCore().setModel(actionModel, "actionModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to set layout of action ui.
        function setLayouts() {
            actionModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            actionModificationLayout.createRow(actionNameComboLebel, actionNameCombo);
            actionModificationLayout.createRow(actionDescLabel, actionDescTF);
            actionModificationLayout.createRow(catL, categoryDropDown);
            actionModificationLayout.createRow(createActionButton, deleteActionButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            actionModificationLayout.createRow(serverResponseMLC);
        }
        return actionModificationLayout;
    }
});