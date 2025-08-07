sap.ui.jsview("com.atachi.base.designer.equipmentCategory.equipmentCategory_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.equipmentCategory.equipmentCategory_modification";
    },
    createContent: function(oController) {
        var equipmentCategoryNameCombo = null;
        var equipmentCategoryNameComboLebel = null;
        var equipmentCategoryDescLabel = null;
        var equipmentCategoryDescTF = null;
        var createEquipmentCategoryButton = null;
        var deleteEquipmentCategoryButton = null;
        equipmentCategoryNameFlag = true;
        equipmentCategoryDescTFFlag = true;
        createEquipmentCategoryComponents();
        setLayouts();
        if (objectKeyGlobal != 'EquipmentCategory') {
            equipmentCategoryNameValue = objectKeyGlobal;
            equipmentCategoryNameCombo.setValue(equipmentCategoryNameValue);
            try {
                equipmentCategoryNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                EquipmentCategoryName: objectKeyGlobal
            };
        }
        //create equipmentCategory components.
        function createEquipmentCategoryComponents() {
            equipmentCategoryNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    equipmentCategoryNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == ''){ 
                    	mbox("ERROR", "EquipmentCategory Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    }else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH){
                    	mbox("ERROR", "EquipmentCategory Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    	return false;
                    } else if (!(/^[a-zA-Z ]+$/.test(currentValue))) {
                    	mbox("ERROR", "EquipmentCategory Name","This field must be Alphabet value");
                    	return false;
                    } else if (currentValue.charAt("0") == " "){
                    	mbox("ERROR", "EquipmentCategory Name", ValidationMessages.ATA_0016_EMPTY);
                    	return false;
                    }else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        equipmentCategoryNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            equipmentCategoryNameCombo.setPlaceholder("Enter EquipmentCategory Name");
            equipmentCategoryNameCombo.setTooltip("This field should be Alphabet");
            equipmentCategoryNameCombo.setEditable(true);
            equipmentCategoryNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctEquipmentCategory>EquipmentCategoryName}"
            });
            equipmentCategoryNameComboLebel = new sap.ui.commons.Label({
                text: "EquipmentCategory Name:",
                required: true,
                labelFor: "equipmentCategoryNameCombo"
            });
            equipmentCategoryDescLabel = new sap.ui.commons.Label({
                text: "EquipmentCategory Desc:",
                labelFor: "equipmentCategoryDescTF"
            });
            // create equipmentCategory Description text field.
            equipmentCategoryDescTF = new sap.ui.commons.TextField({
                change: function() {
                    equipmentCategoryDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "EquipmentCategory Description", ValidationMessages.ATA_0037_EQMTDESC_LEVEL_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "EquipmentCategory Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        equipmentCategoryDescTFFlag = true;
                    }
                }
            });
            equipmentCategoryDescTF.setPlaceholder("Enter EquipmentCategory Description");
            equipmentCategoryDescTF.setTooltip("This field must be Alpha Numeric");
            createEquipmentCategoryButton = new sap.ui.commons.Button({
                text: "Add / Modify EquipmentCategory",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createEquipmentCategory
            });
            
            
            deleteEquipmentCategoryButton = new sap.ui.commons.Button({
                text: "Delete EquipmentCategory",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteEquipmentCategory
            });
            equipmentCategoryNameCombo.attachChange(function() {
                selectedEquipmentCategoryName = equipmentCategoryNameCombo.getValue();
                console.log("selectedCombo-" + selectedEquipmentCategoryName);
                singleEquipmentCategoryModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "EquipmentCategory";
                oAttributeMapData.Condition = [{
                    ColumnName: "EquipmentCategoryName",
                    Value: selectedEquipmentCategoryName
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
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success		: function(data) {
                        if (data.length > 0) {
                            console.log('singleWorkInsModel-' + data);
                            singleEquipmentCategoryModel.setData({
                                equipmentCategoryValues: data[0]
                            });
                        } else {
                            singleEquipmentCategoryModel.setData({
                                equipmentCategoryValues: {}
                            });
                        }
                        console.log('singleEquipmentCategoryModel-' + singleEquipmentCategoryModel.getJSON());
                        sap.ui.getCore().setModel(singleEquipmentCategoryModel, "singleEquipmentCategoryModel");
                        equipmentCategoryDescTF.bindValue("singleEquipmentCategoryModel>/equipmentCategoryValues/EquipmentCategoryDescription");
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
        function verifyInputField() {
            if (!equipmentCategoryNameFlag || equipmentCategoryNameCombo.getValue() == '') {
                equipmentCategoryNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "EquipmentCategory Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }else if (!equipmentCategoryDescTFFlag) {
                equipmentCategoryDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        function createEquipmentCategory() {
            var createJSONData = {};
            var data = {};
            var equipmentCategoryName = equipmentCategoryNameCombo.getValue().trim();
            objectKeyGlobal = equipmentCategoryName;
            if (verifyInputField()) {
                data.EquipmentCategoryName = equipmentCategoryName;
                data.EquipmentCategoryDescription = equipmentCategoryDescTF.getValue();
                createJSONData.EntityName = "EquipmentCategory";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    EquipmentCategoryName: equipmentCategoryName,
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;

                data.adminUserId = sessionUserId;
                $.ajax({
                    type		: "POST",
                    url			: "/"+schemaPackName+"/xsds/designer/AddOrUpdateService.xsjs",
                    contentType	: "application/json",
                    data		: JSON.stringify(createJSONData),
                    dataType	: "json",
                    beforeSend	: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete	: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success		: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        refreshEquipmentCategory();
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
        function deleteEquipmentCategory() {
            var deleteJSONData = {};
            var equipmentCategoryName = equipmentCategoryNameCombo.getValue();
            objectKeyGlobal = equipmentCategoryName;
            deleteJSONData.EntityName = "EquipmentCategory";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                EquipmentCategoryName: equipmentCategoryName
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
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    ServerResponse.setText(JSON.stringify(response));
                    equipmentCategoryDescTF.setValue("");
                    refreshEquipmentCategory();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function refreshEquipmentCategory() {
            var viewData = {};
            viewData.EntityName = "EquipmentCategory";
            viewData.Projection = {
                EquipmentCategoryName: true
            };
            viewData.OrderBy = [{
                ColumnName: "EquipmentCategoryName",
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
                complete	: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    var equipmentCategoryModel = new sap.ui.model.json.JSONModel();
                    equipmentCategoryModel.setData({
                        equipmentCategoryRows: data
                    });
                    sap.ui.getCore().setModel(equipmentCategoryModel, "equipmentCategoryModel");
                    console.log("Equipment Category Name===>", data);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function setLayouts() {
            equipmentCategoryModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['250px', '200px', '150px', '110px', '10px']
            });
            equipmentCategoryModificationLayout.createRow(equipmentCategoryNameComboLebel, equipmentCategoryNameCombo);
            equipmentCategoryModificationLayout.createRow(equipmentCategoryDescLabel, equipmentCategoryDescTF);
            equipmentCategoryModificationLayout.createRow(createEquipmentCategoryButton, deleteEquipmentCategoryButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            equipmentCategoryModificationLayout.createRow(serverResponseMLC);
        }
        return equipmentCategoryModificationLayout;
    }
});