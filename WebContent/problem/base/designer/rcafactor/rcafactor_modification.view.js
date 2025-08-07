sap.ui.jsview("problem.base.designer.rcafactor.rcafactor_modification", {
    getControllerName: function() {
        return "problem.base.designer.rcafactor.rcafactor_modification";
    },
    createContent: function(oController) {
        var rcaFactorNameCombo = null;
        var rcaFactorNameComboLebel = null;
        var rcaFactorDescLabel = null;
        var rcaFactorDescTF = null;
        var factorTypeL = null;
        var checkListIdLabel = null;
        var checkListIdCombo = null;
        var factorTypeDropDown = null;
        var createRcaFactorButton = null;
        var deleteRcaFactorButton = null;
        rcaFactorNameFlag = true;
        rcaFactorDescTFFlag = true;
        factorTypeL = new sap.ui.commons.Label({
            text: " FactorType:",
            labelFor: "factorTypeDropDown"
        });
        checkListIdLabel = new sap.ui.commons.Label({
            text: "Select CheckList :",
            required: true,
            labelFor: "checkListIdCombo"
        });
        createRcaFactorComponents();
        setLayouts();
        if (objectKeyGlobal != 'RcaFactor') {
            rcaFactorNameValue = objectKeyGlobal;
            rcaFactorNameCombo.setValue(rcaFactorNameValue);
            try {
                rcaFactorNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                Name: objectKeyGlobal
            };
        }
        //create rcaFactor components.
        function createRcaFactorComponents() {
                console.log('createRcaFactorComponents');
                rcaFactorNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        NameFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", " Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", " Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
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
                rcaFactorNameCombo.setPlaceholder("Enter RcaFactor Name");
                rcaFactorNameCombo.setTooltip("This field should be Alphabet");
                rcaFactorNameCombo.setEditable(true);
                rcaFactorNameComboTemplate = new sap.ui.core.ListItem({
                    text: "{distinctRcaFactor>Name}"
                });
                rcaFactorNameComboLebel = new sap.ui.commons.Label({
                    text: "RcaFactor Name:",
                    required: true,
                    labelFor: "rcaFactorNameCombo"
                });
                rcaFactorDescLabel = new sap.ui.commons.Label({
                    text: " RcaFactor Desc:",
                    labelFor: "rcaFactorDescTF"
                });
                // create rcaFactor Description text field.
                rcaFactorDescTF = new sap.ui.commons.TextField({
                    change: function() {
                        DescTFFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", " Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                        /*else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
			    	   mbox("ERROR"," Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);*/
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", " Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            rcaFactorDescTFFlag = true;
                        }
                    }
                });
                var FactorType = new sap.ui.commons.ListBox({
                    items: [
                        new sap.ui.core.ListItem({
                            text: "Man"
                        }),
                        new sap.ui.core.ListItem({
                            text: "Machine"
                        }),
                        new sap.ui.core.ListItem({
                            text: "Material"
                        }),
                        new sap.ui.core.ListItem({
                            text: "Manufacturing Process"
                        }),
                        new sap.ui.core.ListItem({
                            text: "Process Step"
                        }),
                        new sap.ui.core.ListItem({
                            text: "System"
                        })
                    ]
                });
                factorTypeDropDown = new sap.ui.commons.DropdownBox({
                    tooltip: "Please Select FactorType.",
                    displaySecondaryValues: false,
                    "association:listBox": FactorType
                });
                checkListIdCombo = new sap.ui.commons.DropdownBox();
                checkListIdCombo.setEditable(true);
                checkListIdCombo.setTooltip("Select CheckList");
                // Create App/ modify  rcaFactor button
                createRcaFactorButton = new sap.ui.commons.Button({
                    text: "Add / Modify RcaFactor",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: createRcaFactor
                });
                // Delete  button
                deleteRcaFactorButton = new sap.ui.commons.Button({
                    text: "Remove RcaFactor",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: deleteRcaFactor
                });
                // create rcaFactor name Components.
                rcaFactorNameCombo.attachChange(function() {
                    selectedName = rcaFactorNameCombo.getValue();
                    console.log("selectedCombo-" + selectedName);
                    singleRcaFactorModel = new sap.ui.model.json.JSONModel();
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "RcaFactor";
                    oAttributeMapData.Condition = [{
                        ColumnName: "Name",
                        Value: selectedName
                    }];
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                            /*$
							.get(
									capaService
											+ "/Single(NameParam='"
											+ selectedName+ "')",
									function(data) {
*/
                            console.log('data 123 data 4', data);
                            if (data != "") {
                                singleRcaFactorModel.setData({
                                    rcaFactorValues: data[0]
                                });
                                console.log('singleRcaFactorModel-' + singleRcaFactorModel.getJSON());
                                sap.ui.getCore().setModel(singleRcaFactorModel, "singleRcaFactorModel");
                                rcaFactorDescTF.bindValue("singleRcaFactorModel>/rcaFactorValues/RcaFactorDescription");
                                console.log('data[0].CheckListName-' + data[0].CheckListID.CheckListName);
                                console.log('data[0].CheckListName-' + data[0].Description);
                                console.log('data[0].CheckListName-' + data[0].FactorType);
                                checkListIdCombo.setValue(data[0].CheckListID.CheckListName);
                                rcaFactorDescTF.setValue(data[0].Description);
                                factorTypeDropDown.setValue(data[0].FactorType);
                            } else {
                                rcaFactorDescTF.setValue("");
                                checkListIdCombo.setValue("");
                                rcaFactorDescTF.setValue("");
                                factorTypeDropDown.setValue("");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                    var oAttributeMapData_checkList = {};
                    oAttributeMapData_checkList.EntityName = "CheckList";
                    oAttributeMapData_checkList.Projection = {
                        CheckListName: true,
                    };
                    oAttributeMapData_checkList.schemaName = schemaPackName;
                    oAttributeMapData_checkList.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(oAttributeMapData_checkList),
                        dataType: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            console.log('Check list test', data);
                            if (data != "") {
                                for (var i = 0; i < data.length; i++) {
                                    checkListIdCombo.addItem(new sap.ui.core.ListItem({
                                        text: data[i].CheckListName
                                    }));
                                }
                            } else {}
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
                if (!rcaFactorNameFlag || rcaFactorNameCombo.getValue() == '') {
                    rcaFactorNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "RcaFactor Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!rcaFactorDescTFFlag) {
                    rcaFactorDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
            // this function is use to create rcaFactor
        function createRcaFactor() {
                var createJSONData = {};
                var data = {};
                var rcaFactorName = rcaFactorNameCombo.getValue().trim();
                objectKeyGlobal = rcaFactorName;
                if (verifyInputField()) {
                    data.Name = rcaFactorName;
                    data.Description = rcaFactorDescTF.getValue();
                    data.FactorType = factorTypeDropDown.getValue();
                    var oJSONEntityData1 = {
                        SubEntity: "CheckList",
                        Key: {
                            CheckListName: checkListIdCombo.getValue()
                        }
                    };
                    data.CheckListID = oJSONEntityData1;
                    createJSONData.EntityName = "RcaFactor";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        Name: rcaFactorName
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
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
                            refreshRcaFactor();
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
            // this function is use to delete rcaFactor
        function deleteRcaFactor() {
                var deleteJSONData = {};
                var rcaFactorName = rcaFactorNameCombo.getValue();
                objectKeyGlobal = rcaFactorName;
                deleteJSONData.EntityName = "RcaFactor";
                deleteJSONData.SessionUser = sessionUserId;
                deleteJSONData.KeyData = {
                    Name: rcaFactorName
                };
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = deleteJSONData.KeyData;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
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
                        refreshRcaFactor();
                        rcaFactorNameCombo.setValue("");
                        rcaFactorDescTF.setValue("");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            //this function is use to refresh rcaFactor
        function refreshRcaFactor() {
                var viewData = {};
                viewData.EntityName = "RcaFactor";
                viewData.Projection = {
                    Name: true
                };
                viewData.OrderBy = [{
                    ColumnName: "Name",
                    Desc: false
                }];
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                        var rcaFactorModel = new sap.ui.model.json.JSONModel();
                        rcaFactorModel.setData({
                            rcaFactorRows: response
                        });
                        sap.ui.getCore().setModel(rcaFactorModel, "rcaFactorModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            // this function is use to set layout of rcaFactor ui.
        function setLayouts() {
            rcaFactorModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            rcaFactorModificationLayout.createRow(rcaFactorNameComboLebel, rcaFactorNameCombo);
            rcaFactorModificationLayout.createRow(rcaFactorDescLabel, rcaFactorDescTF);
            rcaFactorModificationLayout.createRow(factorTypeL, factorTypeDropDown);
            rcaFactorModificationLayout.createRow(checkListIdLabel, checkListIdCombo);
            rcaFactorModificationLayout.createRow(createRcaFactorButton, deleteRcaFactorButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            rcaFactorModificationLayout.createRow(serverResponseMLC);
        }
        return rcaFactorModificationLayout;
    }
});