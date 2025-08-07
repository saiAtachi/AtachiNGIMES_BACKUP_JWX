sap.ui.jsview("com.atachi.base.designer.label.label_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.label.label_modification";
    },
    createContent: function(oController) {
        var labelNameCombo 			= null;
        var labelNameComboLebel 	= null;
        var labelDescLabel 			= null;
        var labelDescTF 			= null;
        var createLabelButton 		= null;
        var deleteLabelButton 		= null;
        labelNameFlag 				= true;
        labelDescTFFlag 			= true;
        createLabelComponents();
        setLayouts();
        if (objectKeyGlobal != 'Label') {
            labelNameValue = objectKeyGlobal;
            labelNameCombo.setValue(labelNameValue);
            try {
                labelNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                LabelName: objectKeyGlobal
            };
        }
       
        function createLabelComponents() {
                labelNameCombo = new sap.ui.commons.ComboBox({
                    change: function() {
                        labelNameFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue == '') mbox("ERROR", "Label Name", ValidationMessages.ATA_0016_EMPTY);
                        else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Label Name", ValidationMessages.ATA_0115_LABLENAME_LEVEL_LENGTH_MAX_ERROR);
                        else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Label Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Label Name", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            ServerResponse.setText("");
                            labelNameFlag = true;
                        }
                        AttributeSetView = sap.ui.view({
                            viewName: "com.atachi.base.designer.home.attribute_set_modification",
                            type: sap.ui.core.mvc.ViewType.JS
                        });
                        AttributeSetPanel.removeAllContent();
                        AttributeSetPanel.addContent(AttributeSetView);
                    }
                });
                labelNameCombo.setPlaceholder("Enter Label Name");
                labelNameCombo.setTooltip("This field should be Alphabet");
                labelNameCombo.setEditable(true);
                labelNameComboTemplate = new sap.ui.core.ListItem({
                    text	: "{distinctLabel>LabelName}"
                });
                labelNameComboLebel = new sap.ui.commons.Label({
                    text		: "Label Name:",
                    required	: true,
                    labelFor	: "labelNameCombo"
                });
                labelDescLabel = new sap.ui.commons.Label({
                    text		: "Label Desc:",
                    labelFor	: "labelDescTF"
                });
                
                labelDescTF = new sap.ui.commons.TextField({
                    change	: function() {
                        labelDescTFFlag = false;
                        var currentValue = this.getValue();
                        this.setValueState(sap.ui.core.ValueState.Error);
                        if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Label Description", ValidationMessages.ATA_0081_LABELDESC_LENGTH_MAX_ERROR);
                        else if (currentValue.charAt("0") == " ") mbox("ERROR", "Label Description", ValidationMessages.ATA_0016_EMPTY);
                        else {
                            this.setValueState(sap.ui.core.ValueState.Success);
                            labelDescTFFlag = true;
                        }
                    }
                });
                labelDescTF.setPlaceholder("Enter Label Description");
                labelDescTF.setTooltip("This field must be Alpha Numeric");
                
                createLabelButton = new sap.ui.commons.Button({
                    text	: "Add / Modify Label",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: createLabel
                });
                
                deleteLabelButton = new sap.ui.commons.Button({
                    text	: "Delete Label",
                    style	: sap.ui.commons.ButtonStyle.Accept,
                    press	: deleteLabel
                });
              
                labelNameCombo.attachChange(function() {
                    selectedLabelName 	= labelNameCombo.getValue();
                    singleLabelModel 	= new sap.ui.model.json.JSONModel();
                    var oAttributeMapData 				= {};
                    oAttributeMapData.EntityName 		= "Label";
                    oAttributeMapData.Condition 		= [{
                        ColumnName	: "LabelName",
                        Value		: selectedLabelName
                    }];
                    oAttributeMapData.schemaName 		= schemaPackName;
                    oAttributeMapData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(oAttributeMapData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                        success			: function(data) {
                            if (data.length > 0) {
                                console.log('singleWorkInsModel-' + data);
                                singleLabelModel.setData({
                                    labelValues: data[0]
                                });
                            } else {
                                singleLabelModel.setData({
                                    labelValues: {}
                                });
                            }
                            console.log('singleLabelModel-' + singleLabelModel.getJSON());
                            sap.ui.getCore().setModel(singleLabelModel, "singleLabelModel");
                            labelDescTF.bindValue("singleLabelModel>/labelValues/LabelDescription");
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
            
        function verifyInputField() {
                if (!labelNameFlag || labelNameCombo.getValue() == '') {
                    labelNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "Label Name", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!labelDescTFFlag) {
                    labelDescTF.setValueState(sap.ui.core.ValueState.Error);
                    return false;
                }
                return true;
            }
            
        function createLabel() {
                var createJSONData 			= {};
                var data 					= {};
                var labelName 				= labelNameCombo.getValue().trim();
                objectKeyGlobal 			= labelName;
                if (verifyInputField()) {
                    data.LabelName 					= labelName;
                    data.LabelDescription 			= labelDescTF.getValue();
                    createJSONData.EntityName 		= "Label";
                    createJSONData.SessionUser 		= sessionUserId;
                    createJSONData.JSONEntityData 	= data;
                    createJSONData.KeyData 			= {
                        LabelName	: labelName
                    };
                    data.adminUserId 				= sessionUserId;
                    createJSONData.schemaName 		= schemaPackName;
                    createJSONData.cdsName 			= cdsName;
                    $.ajax({
                        type			: "POST",
                        url				: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                        contentType		: "application/json",
                        data			: JSON.stringify(createJSONData),
                        dataType		: "json",
                        beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                        complete		: function(data) { sap.ui.core.BusyIndicator.hide();},
                        success			: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshLabel();
                        },
                        error			: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    ServerResponse.setText("Please correct the input fields.");
                }
            }
        function deleteLabel() {
                var deleteJSONData 				= {};
                var labelName 					= labelNameCombo.getValue();
                objectKeyGlobal 				= labelName;
                deleteJSONData.EntityName 		= "Label";
                deleteJSONData.SessionUser 		= sessionUserId;
                deleteJSONData.KeyData = {
                    LabelName	: labelName
                };
                deleteJSONData.schemaName 	= schemaPackName;
                deleteJSONData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(deleteJSONData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        labelDescTF.setValue("");
                        refreshLabel();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function refreshLabel() {
                var viewData 			= {};
                viewData.EntityName 	= "Label";
                viewData.Projection 	= {
                    LabelName	: true
                };
                viewData.OrderBy 		= [{
                    ColumnName	: "LabelName",
                    Desc		: false
                }];
                viewData.schemaName 	= schemaPackName;
                viewData.cdsName 		= cdsName;
                $.ajax({
                    type			: "POST",
                    url				: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType		: "application/json",
                    data			: JSON.stringify(viewData),
                    dataType		: "json",
                    beforeSend		: function(data) {sap.ui.core.BusyIndicator.show(0);},
                    complete		: function(data) {sap.ui.core.BusyIndicator.hide();},
                    success			: function(data) {
                        var labelModel = new sap.ui.model.json.JSONModel();
                        labelModel.setData({
                            labelRows	: data
                        });
                        sap.ui.getCore().setModel(labelModel, "labelModel");
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            
        function setLayouts() {
            labelModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed		: true,
                width			: '680px',
                columns			: 5,
                widths			: ['200px', '200px', '150px', '110px', '10px']
            });
            
            labelModificationLayout.createRow(labelNameComboLebel, labelNameCombo);
            labelModificationLayout.createRow(labelDescLabel, labelDescTF);
            labelModificationLayout.createRow(createLabelButton, deleteLabelButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            labelModificationLayout.createRow(serverResponseMLC);
        }
        return labelModificationLayout;
    }
});