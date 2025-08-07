function isReservedWord(value) {
    if (reservedWords.indexOf(value) == -1) return true;
    else return false;
}
$("ClearPack.WebContent.com.atachi.base.core.services", "dcs");
sap.ui.jsview("com.atachi.base.designer.dcs.dcs_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.dcs.dcs_modification";
    },
    createContent: function(oController) {
        var dcsNameCombo = null;
        var dcsNameComboLebel = null;
        var DCSDescLabel = null;
        var dcsDescTF = null;
        var DCSTypeLabel = null;
        var dcsTypeDropBox = null;
        var saveDcsButton = null;
        var deleteDcsButton = null;
        var AttributeNameLabel = null;
        var attributeNameTF = null;
        var AttributeTypeLabel = null;
        var dataTypeDB = null;
        var LengthLabel = null;
        var LengthTF = null;
        var PrecisionLabel = null;
        var PrecisionTF = null;
        var LowerLimitLabel = null;
        var LowerLimitTF = null;
        var UpperLimitLabel = null;
        var UpperLimitTF = null;
        var DefaultValueLabel = null;
        var DefaultValueTF = null;
        var dcsNameFlag = true;
        var dcsDescTFFlag = true;
        var dcsAttributeTabel = null;
        var singleDcsAttributeModel = new sap.ui.model.json.JSONModel();
        var attributeName = "";
        dcsNameCombo = new sap.ui.commons.ComboBox({
            change: function() {
                dcsNameFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue == '') mbox("ERROR", "DCS Name", ValidationMessages.ATA_0016_EMPTY);
                else if (currentValue.length > ValidationLimits.ATA_142_DCS_DCS_NAME_MAX_LENGTH) mbox("ERROR", "DCS Name", ValidationMessages.ATA_0054_DCS_DCS_NAME_MAX_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "DCS Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "DCS Name", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    ServerResponse.setText("");
                    dcsNameFlag = true;
                }
            }
        });
        createDcsComponents();
        if (objectKeyGlobal != 'DCS') {
            dcsNameValue = objectKeyGlobal;
            dcsNameCombo.setValue(dcsNameValue);
            try {
                dcsNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                DcsName: dcsNameValue
            };
        }
        // this function is use for create Dcs and Text field
        // validation
        function createDcsComponents() {
            dcsNameCombo.setPlaceholder("Enter DCS Name");
            dcsNameCombo.setEditable(true);
            dcsNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctDcs>dcsName}"
            });
            dcsNameComboLebel = new sap.ui.commons.Label({
                text: "DCSName:",
                required: true,
                labelFor: "dcsNameCombo"
            });
            DCSDescLabel = new sap.ui.commons.Label({
                text: "DCSDesc:",
                labelFor: "dcsDescTF"
            });
            // creating text field for DCS Description.
            dcsDescTF = new sap.ui.commons.TextField({
                change: function() {
                    dcsDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_143_DCS_DCS_DESC_MAX_LENGTH) mbox("ERROR", "Dsc Description", ValidationMessages.ATA_0055_DCS_DCS_DESC_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "DCS Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        dcsDescTFFlag = true;
                    }
                }
            });
            dcsDescTF.setPlaceholder("Enter Dcs Description");
            dcsDescTF.setTooltip("This field should be Alphabet or Numeric");
            DCSTypeLabel = new sap.ui.commons.Label({
                text: "DCSType:",
                required: true,
                labelFor: "dcsTypeDropBox"
            });
            // this variable is use to create reasonCodes category dropdownBoX.
            dcsTypeDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 9,
                editable: false,
                change : function(){
                	var DCSType=dcsTypeDropBox.getValue();
                	if(DCSType!="Select"){
                		dcsTypeDropBox.setValueState(sap.ui.core.ValueState.Success);	
                		return true;
                	}
                }
            });
            
            dcsTypeDropBox.setPlaceholder("Select Category");
            dcsTypeDropBox.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; index < dcsType_Category.length; index++) dcsTypeDropBox.addItem(new sap.ui.core.ListItem({
                text: dcsType_Category[index]
            }));
            // creating table for DCS attribute.
            dcsAttributeTabel = new sap.ui.table.DataTable({
                visibleRowCount: 6,
                editable: true,
                selectionMode: sap.ui.table.SelectionMode.Single,
                navigationMode: sap.ui.table.NavigationMode.Paginator,
                enableColumnReordering: true,
            });
            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeName");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Attribute Name"
                }),
                template: oControl,
                sortProperty: "AttributeName",
                filterProperty: "AttributeName",
                edit: true
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeType");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Attribute Type"
                }),
                template: oControl,
                sortProperty: "AttributeType",
                filterProperty: "AttributeType"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Length");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Length"
                }),
                template: oControl,
                sortProperty: "Length",
                filterProperty: "Length",
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Precision");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Precision"
                }),
                template: oControl,
                sortProperty: "Precision",
                filterProperty: "Precision"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "LowerLimit");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Lower Limit"
                }),
                template: oControl,
                sortProperty: "LowerLimit",
                filterProperty: "LowerLimit"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "UpperLimit");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Upper Limit"
                }),
                template: oControl,
                sortProperty: "UpperLimit",
                filterProperty: "UpperLimit"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "DefaultValue");
            dcsAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Default Value"
                }),
                template: oControl,
                sortProperty: "DefaultValue",
                filterProperty: "DefaultValue"
            }));
            saveDcsButton = new sap.ui.commons.Button({
                text: "Add / Modify DCS",
                style: sap.ui.commons.ButtonStyle.Accept,
                press : createDcs
                
            });
            // Delete DCS button
            deleteDcsButton = new sap.ui.commons.Button({
                text: "Remove DCS",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteDcs
            });
            // creating combo box for Dcs Name
            dcsNameCombo.attachChange(function() {
                selectedDcsName = dcsNameCombo.getValue().trim();
                console.log("selectedCombo-" + selectedDcsName);
                singleDcsModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "DataCollectionSet";
                oAttributeMapData.Condition = [{
                    ColumnName: "DcsName",
                    Value: selectedDcsName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                            dcsTypeDropBox.setEditable(true);
                            singleDcsModel.setData({
                                dcsValues: data[0]
                            });
                            console.log('singleDcsModel-' + singleDcsModel.getJSON());
                            sap.ui.getCore().setModel(singleDcsModel, "singleDcsModel");
                            dcsDescTF.bindValue("singleDcsModel>/dcsValues/DcsDescription");
                            dcsTypeDropBox.bindValue("singleDcsModel>/dcsValues/DcsType");
                            if (data[0].ModificationAllowed === "FALSE") {
                                addDCSAttrButton.setEnabled(false);
                                deleteDCSAttrButton.setEnabled(false);
                                SaveDcsAttributeTable.setEnabled(false);
                            }
                        } else {
                            dcsDescTF.setValue("");
                            dcsTypeDropBox.setValue("Select");
                            dcsTypeDropBox.setEditable(true);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                getDcsAttributeSet();
            });
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function rowSelectionChange(oEvent) {
            console.log("your_key");
        }
        // this function is use to verify input field
        function verifyInputField() {
            if (!dcsNameFlag || dcsNameCombo.getValue() == '') {
                dcsNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Dcs Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!dcsDescTFFlag) {
                dcsDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }else if(dcsTypeDropBox.getValue().trim()=="Select"){
            	dcsTypeDropBox.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "DCS Type", "Please Select The DCS Type:");
                return false;
            }
            return true;
        }
        // this function is use to create Dcs
        function createDcs() {
            var createJSONData = {};
            var data = {};
            var dcsName = dcsNameCombo.getValue().trim();
            objectKeyGlobal = dcsName;
            if (verifyInputField()) {
                if (isReservedWord(dcsName)) {
                    data.DcsName = dcsName;
                    data.DcsDescription = dcsDescTF.getValue();
                    data.DcsType = dcsTypeDropBox.getValue();
                    createJSONData.EntityName = "DataCollectionSet";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        DcsName: dcsName
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type		: "POST",
                        url			: "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                        contentType	: "application/json",
                        data		: JSON.stringify(createJSONData),
                        dataType	: "json",
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshDCS();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    dcsNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    ServerResponse.setText(dcsName + " is a Reseved Word.");
                }
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to refresh the DCS node
        function refreshDCS() {
            var viewData = {};
            viewData.EntityName = "DataCollectionSet";
            viewData.Projection = {
                DcsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DcsName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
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
                    var dcsModel = new sap.ui.model.json.JSONModel();
                    dcsModel.setData({
                        dcsRows: data
                    });
                    sap.ui.getCore().setModel(dcsModel, "dcsModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to delete Dcs
        function deleteDcs() {
            var createJSONData = {};
            var dcsName = dcsNameCombo.getValue();
            objectKeyGlobal = dcsName;
            if (verifyInputField()) {
                createJSONData.EntityName = "DataCollectionSet";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    DcsName: dcsName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/DCSAttrDeleteService.xsjs",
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
                        refreshDCS();
                        dcsDescTF.setValue("");
                        dcsTypeDropBox.setValue("");
                        deleteDCSTable();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please enter or select Operation ID in Combo Box.");
            }
        }
        // this function is use to delete DCS Table.
        function deleteDCSTable() {
            console.log("DownloAD--");
            selectedDcsName = dcsNameCombo.getValue();
            dcsType = dcsTypeDropBox.getValue();
            var createJSONData = {};
            createJSONData.DcsName = selectedDcsName;
            createJSONData.DcsType = dcsType;
            createJSONData.Cmd = "Delete";
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/CreateDCSTable.xsjs",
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
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) {} else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // creating button for add attribute.
        var addDCSAttrButton = new sap.ui.commons.Button({
            text: "Add Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addDCSAttribute
        });
        // creating delete button for attribute.
        var deleteDCSAttrButton = new sap.ui.commons.Button({
            text: "Delete Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: deleteDCSAttrData
        });
        // creating button for save DCS table.
        SaveDcsAttributeTable = new sap.ui.commons.Button({
            text: "Add/SaveDCSTable",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: DcsTableAvailable
        });
        saveDCSAttrResponseTV = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        dcsAttrDialog = new sap.ui.commons.Dialog();
        dcsAttrDialog.setKeepInWindow(true);
        dcsAttrDialog.setTitle("Insert DCS Attribute Items");
        dcsAttrDialog.setWidth("400px");
        dcsAttrDialog.setHeight("350px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        dcsAttrDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            press: closeDialog
        });
        dcsAttrDialog.setModal(true);
        dcsAttrDialog.addButton(buttonClose);
        dcsAttrDialog.setDefaultButton(buttonClose);
        AttributeNameLabel = new sap.ui.commons.Label({
            text: "AttributeName:",
            labelFor: " attributeNameTF"
        });
        attributeNameTF = new sap.ui.commons.TextField();
        attributeNameTF.setPlaceholder("Enter AttributeName");
        attributeNameTF.setTooltip("This field should be String");
        AttributeTypeLabel = new sap.ui.commons.Label({
            text: " AttributeType:",
            labelFor: " AttributeTypeTF"
        });
        LengthLabel = new sap.ui.commons.Label({
            text: " Length:",
            labelFor: " LengthTF"
        });
        LengthTF = new sap.ui.commons.TextField();
        LengthTF.setPlaceholder("Enter Length");
        LengthTF.setTooltip("This field must be Integer");
        PrecisionLabel = new sap.ui.commons.Label({
            text: " Precision:",
            labelFor: " PrecisionTF"
        });
        PrecisionTF = new sap.ui.commons.TextField();
        PrecisionTF.setPlaceholder("Enter Precision");
        PrecisionTF.setTooltip("This field must be Integer");
        LowerLimitLabel = new sap.ui.commons.Label({
            text: " LowerLimit:",
            labelFor: " LowerLimitTF"
        });
        LowerLimitTF = new sap.ui.commons.TextField();
        LowerLimitTF.setPlaceholder("Enter LowerLimit");
        LowerLimitTF.setTooltip("This field must be DecimalFloat");
        UpperLimitLabel = new sap.ui.commons.Label({
            text: "  UpperLimit:",
            labelFor: "  UpperLimitTF"
        });
        UpperLimitTF = new sap.ui.commons.TextField();
        UpperLimitTF.setPlaceholder("Enter UpperLimit");
        UpperLimitTF.setTooltip("This field must be DecimalFloat");
        DefaultValueLabel = new sap.ui.commons.Label({
            text: " DefaultValue:",
            labelFor: " DefaultValueTF"
        });
        DefaultValueTF = new sap.ui.commons.TextField();
        DefaultValueTF.setPlaceholder("Enter DefaultValue");
        DefaultValueTF.setTooltip("This field must be DefaultValue");
        dataTypeDB = new sap.ui.commons.DropdownBox({
            items: [new sap.ui.core.ListItem({
                text: "Select",
                key: ""
            }), new sap.ui.core.ListItem({
                text: "String",
                key: "String"
            }), new sap.ui.core.ListItem({
                text: "Integer",
                key: "Integer"
            }), new sap.ui.core.ListItem({
                text: "Boolean",
                key: "Boolean"
            }), new sap.ui.core.ListItem({
                text: "DecimalFloat",
                key: "DecimalFloat"
            }), new sap.ui.core.ListItem({
                text: "LocalDate",
                key: "LocalDate"
            })],
            // this function is use to select field respected attribute type
            change: function(oEvent) {
                var selectedKey = (oEvent.oSource.getSelectedKey());
                if (selectedKey == "Integer") {
                    LengthTF.setValue("NA");
                    PrecisionTF.setValue("NA");
                    LowerLimitTF.setValue("");
                    UpperLimitTF.setValue("");
                    LengthTF.setEditable(false);
                    PrecisionTF.setEditable(false);
                    LowerLimitTF.setEditable(true);
                    UpperLimitTF.setEditable(true);
                    DefaultValueTF.setEditable(true);
                } else if (selectedKey == "String") {
                    PrecisionTF.setEditable(false);
                    LowerLimitTF.setEditable(false);
                    UpperLimitTF.setEditable(false);
                    LengthTF.setEditable(true);
                    DefaultValueTF.setEditable(true);
                    PrecisionTF.setValue("NA");
                    LowerLimitTF.setValue("NA");
                    UpperLimitTF.setValue("NA");
                    LengthTF.setValue("");
                    DefaultValueTF.setValue("");
                } else if (selectedKey == "Boolean") {
                    LengthTF.setEditable(false);
                    PrecisionTF.setEditable(false);
                    LowerLimitTF.setEditable(false);
                    UpperLimitTF.setEditable(false);
                    DefaultValueTF.setEditable(true);
                    LengthTF.setValue("NA");
                    PrecisionTF.setValue("NA");
                    UpperLimitTF.setValue("NA");
                    DefaultValueTF.setValue("NA");
                    DefaultValueTF.setValue("");
                } else if (selectedKey == "DecimalFloat") {
                    LengthTF.setEditable(false);
                    PrecisionTF.setEditable(true);
                    LowerLimitTF.setEditable(true);
                    UpperLimitTF.setEditable(true);
                    DefaultValueTF.setEditable(true);
                    LengthTF.setValue("NA");
                    PrecisionTF.setValue("");
                    LowerLimitTF.setValue("");
                    UpperLimitTF.setValue("");
                    DefaultValueTF.setValue("");
                } else if (selectedKey == "LocalDate") {
                    LengthTF.setEditable(false);
                    PrecisionTF.setEditable(false);
                    LowerLimitTF.setEditable(false);
                    UpperLimitTF.setEditable(false);
                    DefaultValueTF.setEditable(false);
                    LengthTF.setValue("NA");
                    PrecisionTF.setValue("NA");
                    LowerLimitTF.setValue("NA");
                    UpperLimitTF.setValue("NA");
                    DefaultValueTF.setValue("NA");
                }
            }
        });
        // creating layout for DCS Attribute.
        var dcsAttrItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '300px',
            columns: 3,
            widths: ['100px', '150px', '40px']
        });
        dcsAttrDialog.addContent(dcsAttrItemLayout);

        function addDCSAttribute() {
            dcsAttrDialog.open();
            attributeNameTF.setValue("");
            LengthTF.setValue("");
            PrecisionTF.setValue("");
            LowerLimitTF.setValue("");
            UpperLimitTF.setValue("");
            DefaultValueTF.setValue("");
            dataTypeDB.setValue("");
        }
        var saveDCSAttrDataButton = new sap.ui.commons.Button({
            text: "Save",
            press: saveDCSAttrData
        });
        dcsAttrItemLayout.createRow(AttributeNameLabel, attributeNameTF);
        dcsAttrItemLayout.createRow(AttributeTypeLabel, dataTypeDB);
        dcsAttrItemLayout.createRow(LengthLabel, LengthTF);
        dcsAttrItemLayout.createRow(PrecisionLabel, PrecisionTF);
        dcsAttrItemLayout.createRow(LowerLimitLabel, LowerLimitTF);
        dcsAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
        dcsAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
        dcsAttrItemLayout.createRow(DefaultValueLabel, DefaultValueTF);
        dcsAttrItemLayout.createRow(saveDCSAttrDataButton);
        var dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dcsMLC.setColSpan(3);
        dcsMLC.addContent(saveDCSAttrResponseTV);
        dcsAttrItemLayout.createRow(dcsMLC);
        // this function is use to get Dcs Attribute.
        function getDcsAttributeSet() {
            selectedDcsName = dcsNameCombo.getValue();
            console.log("selectedCombo-" + selectedDcsName);
            var viewFilterData = {};
            viewFilterData.EntityName = "DataCollectionSetAttribute";
            viewFilterData.Condition = [{
                ColumnName: "DcsName",
                Value: selectedDcsName
            }];
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType	: "application/json",
                data		: JSON.stringify(viewFilterData),
                dataType	: "json",
                beforeSend	: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("data--", data);
                    singleDcsAttributeModel.setData({
                        dcsAttributeValues: data
                    });
                    sap.ui.getCore().setModel(singleDcsAttributeModel, "singleDcsAttributeModel");
                    dcsAttributeTabel.setModel(singleDcsAttributeModel);
                    dcsAttributeTabel.bindRows("/dcsAttributeValues");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        TableAvailableDialog = new sap.ui.commons.Dialog();
        TableAvailableDialog.setKeepInWindow(true);
        TableAvailableDialog.setTitle("DCS Attribute Table");
        TableAvailableDialog.setWidth("320px");
        TableAvailableDialog.setHeight("150px");
        TableAvailableDialog.setModal(true)

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        TableAvailableDialog.setAutoClose(false);
        var closeButton = new sap.ui.commons.Button({
            text: "Close",
            press: closeTableDialog
        });
        var saveDCSTableButton = new sap.ui.commons.Button({
            text: "Create Table",
            press: saveDcsTable
        });
        TableAvailableDialog.setDefaultButton(buttonClose);
        DefaultValueLabel = new sap.ui.commons.Label({
            text: " DefaultValue:",
            labelFor: " DefaultValueTF"
        });
        WarningTF = new sap.ui.commons.Label({
            text: "All the data will be lost if you Recreate this DCS Table"
        });

        function closeTableDialog() {
            TableAvailableDialog.close();
        }
        // creating layout for DCS Table.
        var dcsTableLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '320px',
            columns: 2,
            widths: ['250px', '50px']
        });
        TableAvailableDialog.addContent(dcsTableLayout);
        dcsTableLayout.createRow(WarningTF);
        dcsTableLayout.createRow(saveDCSTableButton);
        dcsTableLayout.createRow(closeButton);
        // this function is use to test availability of Run time DCS Table.
        function DcsTableAvailable() {
            console.log("Table availability.");
            selectedDcsName = dcsNameCombo.getValue();
            var createJSONData = {};
            createJSONData.DcsName = selectedDcsName;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/IsDCSTableAvailable.xsjs",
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
                    if (response == "AVAILABLE") {
                        TableAvailableDialog.open();
                    } else saveDcsTable();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to save DCS Table.
        function saveDcsTable() {
            TableAvailableDialog.close();
            console.log("DownloAD--");
            selectedDcsName = dcsNameCombo.getValue();
            dcsType = dcsTypeDropBox.getValue();
            var createJSONData = {};
            createJSONData.DcsName = selectedDcsName;
            createJSONData.DcsType = dcsType;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type		: "POST",
                url			: "/" + schemaPackName + "/xsds/designer/CreateDCSTable.xsjs",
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
                    if (response == "Laptop Deleted and Created Sucessfully.") {
                        dcsTableDialog.open();
                    }
                    ServerResponse.setText(response);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to open Dialog box for DCS attribute.
        function saveDCSAttrData() {
            dcsName = dcsNameCombo.getValue();
            if (dcsName != '') {
                saveDCSAttributeData();
            } else {
                ServerResponse.setText("First Create DCS.");
            }
        }
        // this funtion is use to varify Dcs Attribute.
        function verifyAttibuteField() {
            var dataType = dataTypeDB.getSelectedKey();
            if (attributeNameTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "DCS Attribute", "Field Should not be Empty");
                return false;
            } else if (!attributeNameTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                mbox("ERROR", "DCS Attribute", "Field Should be AlphaNumeric");
                return false;
            } else if (LengthTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "DCS Attribute", "Field Should not be Empty");
                return false;
            } else if (LengthTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
                mbox("ERROR", "Length", "Length Should be less than 15 charecter");
                return false;
            } else if (PrecisionTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "DCS Attribute", "Field Should not be Empty");
                return false;
            } else if (PrecisionTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
                mbox("ERROR", "Precision", "Precision Should be less than 15 charecter");
                return false;
            } else if (LowerLimitTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "LowerLimit", "Field Should not be Empty");
                return false;
            } else if (LowerLimitTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
                mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 15 charecter");
                return false;
            } else if (UpperLimitTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "UpperLimit", "Field Should not be Empty");
                return false;
            } else if (UpperLimitTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
                mbox("ERROR", "UpperLimit", "UpperLimit Should be less than 15 charecter");
                return false;
            } else if (DefaultValueTF.getValue().charAt("0") == " ") {
                mbox("ERROR", "DefaultValue", "Field Should not be Empty");
                return false;
            } else if (dataType == "String") {
                if (LengthTF.getValue().trim() == "") {
                    mbox("ERROR", "Length Value", "Field Should not be Empty");
                    return false;
                } else if (LengthTF.getValue().length > ValidationLimits.ATA_102_APP_USER_ID_MAX_LENGTH) {
                    mbox("ERROR", "Length", "Length Should be less than 15 character");
                    return false;
                } else if ((LengthTF.getValue()) <= (DefaultValueTF.getValue())) {
                    mbox("ERROR", "DefaultValue", "DefaultValue Should be Lessthan Length");
                    return false;
                } else if (!LengthTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "Length", "Field Should be Integer Values");
                    return false;
                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "DefaultValue", "Field Should be Integer Values");
                    return false;
                }
                if (DefaultValueTF.getValue().trim() == "") {
                    mbox("ERROR", "Default Value", "Field Should not be Empty");
                    return false;
                }
            } else if (dataType == "Integer" && LowerLimitTF.getValue() == "") {
                mbox("ERROR", "LowerLimit", "Field Should not be Empty");
                return false;
            } else if (dataType == "Integer") {
                if (parseInt(LowerLimitTF.getValue()) >= parseInt(UpperLimitTF.getValue())) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be Lessthan Upper Limit");
                    return false;
                }
                if (!LowerLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "LowerLimit", "Field Should be Interger Values");
                    return false;
                } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "UpperLimit", "Field Should be Interger Values");
                    return false;
                }
            } else if (dataType == "Integer" && (!LowerLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC))) {
                mbox("ERROR", "LowerLimit", "Field Should be Interger Values");
                return false;
            } else if (dataType == "Integer" && UpperLimitTF.getValue() == "") {
                mbox("ERROR", "UpperLimit", "Field Should not be Empty");
                return false;
            } else if (dataType == "Integer" && (!UpperLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC))) {
                mbox("ERROR", "UpperLimit", "Field Should be Interger Values");
                return false;
            } else if (dataType == "Integer" && DefaultValueTF.getValue() == "") {
                mbox("ERROR", "DefaultValue", "Field Should not be Empty");
                return false;
            } else if (dataType == "DecimalFloat") {
                if (PrecisionTF.getValue().trim() == "" && !PrecisionTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
                    mbox("ERROR", "Precision", "Field Should not be Empty and Should be an Float");
                    return false;
                } else if ((PrecisionTF.getValue() > 3)) {
                    mbox("ERROR", "Precision", "Field Should be less than 3 and and greater than 0");
                    return false;
                } else if (LowerLimitTF.getValue().trim() == "") {
                    mbox("ERROR", "LowerLimit", "Field Should not be Empty");
                    return false;
                } else if (UpperLimitTF.getValue().trim() == "") {
                    mbox("ERROR", "UpperLimit", "Field Should not be Empty");
                    return false;
                }
                if (!LowerLimitTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
                    mbox("ERROR", "LowerLimit", "Field Should be Float Values");
                    return false;
                } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
                    mbox("ERROR", "UpperLimit", "Field Should be Float Values");
                    return false;
                } else if (LowerLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
                    return false;
                } else if (UpperLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
                    return false;
                } else if (parseFloat(LowerLimitTF.getValue()) >= parseFloat(UpperLimitTF.getValue())) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be Lessthan Upper Limit");
                    return false;
                } else if (DefaultValueTF.getValue().trim() == "") {
                    mbox("ERROR", "Default Value", "Field Should not be Empty");
                    return false;
                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_205_FLOAT)) {
                    mbox("ERROR", "Default Value", "Field Should not be Empty");
                    return false;
                } else if (parseFloat(DefaultValueTF.getValue()) < parseFloat(LowerLimitTF.getValue())) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                } else if (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue())) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                }
            } else if (dataType == "Boolean" && DefaultValueTF.getValue() == "") {
                mbox("ERROR", "DefaultValue", "Field Should not be Empty");
                return false;
            } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) {
                DefaultValueTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "DefaultValue", "Field Should be AlphaNumeric");
                return false;
            }
            return true;
        }
        // this function is use to save DCS Attribute Data.
        function saveDCSAttributeData() {
            if (verifyAttibuteField()) {
                dcsName = dcsNameCombo.getValue();
                var AttributeNameValue = attributeNameTF.getValue();
                var selectedKey = dataTypeDB.getSelectedKey();
                var createJSONData = {};
                var data = {};
                if (AttributeNameValue != '') {
                    if (isReservedWord(AttributeNameValue)) {
                        if (selectedKey != '') {
                            data.DcsName = dcsName;
                            data.AttributeName = AttributeNameValue;
                            data.AttributeType = selectedKey;
                            data.DefaultValue = DefaultValueTF.getValue();
                            createJSONData.EntityName = "DataCollectionSetAttribute";
                            createJSONData.SessionUser = sessionUserId;
                            createJSONData.KeyData = {
                                DcsName: dcsName,
                                AttributeName: AttributeNameValue
                            };
                            var flag = true;
                            if (selectedKey == "String") {
                                var length = LengthTF.getValue();
                                if (length.match(ValidationRegex.ATA_202_NUMERIC)) {
                                    console.log("Entered");
                                    data.Length = parseInt(length);
                                    flag = true;
                                } else {
                                    LengthTF.setValueState(sap.ui.core.ValueState.Error);
                                    saveDCSAttrResponseTV.setText("Length Must be Numaric and Greater Than Zero.");
                                    flag = false;
                                }
                            } else if (selectedKey == "Integer") {
                                var lowerLimit = LowerLimitTF.getValue();
                                var upperLimit = UpperLimitTF.getValue();
                                var defaultLimit = DefaultValueTF.getValue();
                                if ((lowerLimit && upperLimit).match(ValidationRegex.ATA_205_FLOAT) || (lowerLimit && upperLimit).match(ValidationRegex.ATA_202_NUMERIC) && (lowerLimit && defaultLimit).match(ValidationRegex.ATA_205_FLOAT) || (lowerLimit && defaultLimit).match(ValidationRegex.ATA_202_NUMERIC)) {
                                    data.LowerLimit = parseFloat(LowerLimitTF.getValue());
                                    data.UpperLimit = parseFloat(upperLimit);
                                    flag = true;
                                } else {
                                    flag = false;
                                    LowerLimitTF.setValueState(sap.ui.core.ValueState.Error);
                                    UpperLimitTF.setValueState(sap.ui.core.ValueState.Error);
                                    DefaultValueTF.setValueState(sap.ui.core.ValueState.Error);
                                    saveDCSAttrResponseTV.setText("LowerLimit , UpperLimit and DefaultLimitField Should Be Integer Value.");
                                }
                            } else if (selectedKey == "DecimalFloat") {
                                var precision = PrecisionTF.getValue();
                                var lowerLimit = LowerLimitTF.getValue();
                                var upperLimit = UpperLimitTF.getValue();
                                console.log("lowerLimit", lowerLimit);
                                console.log("upperLimit", upperLimit);
                                if (precision.match(ValidationRegex.ATA_202_NUMERIC) && (lowerLimit && upperLimit).match(ValidationRegex.ATA_205_FLOAT)) {
                                    data.Precision = parseInt(precision);
                                    data.LowerLimit = parseFloat(lowerLimit);
                                    data.UpperLimit = parseFloat(upperLimit);
                                    flag = true;
                                } else {
                                    flag = false;
                                    LowerLimitTF.setValueState(sap.ui.core.ValueState.Error);
                                    UpperLimitTF.setValueState(sap.ui.core.ValueState.Error);
                                    saveDCSAttrResponseTV.setText(" LowerLimit and UpperLimit Field Should Be Decimal Float Value.");
                                }
                            }
                            if (flag) {
                                createJSONData.JSONEntityData = data;
                                createJSONData.schemaName = schemaPackName;
                                createJSONData.cdsName = cdsName;
                                $.ajax({
                                    type		: "POST",
                                    url			: "/" + schemaPackName + "/xsds/designer/AddOrUpdateWithJSONElemntsService.xsjs",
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
                                        getDcsAttributeSet();
                                        dcsAttrDialog.close();
                                    },
                                    error: function(response) {
                                        console.log("Request Failed==>", response);
                                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                                        else ServerResponse.setText("Invalid Service Name");
                                    },
                                });
                            }
                        } else {
                            dataTypeDB.setValueState(sap.ui.core.ValueState.Error);
                            saveDCSAttrResponseTV.setText("Please select  Attribute Type.");
                        }
                    } else {
                        attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
                        saveDCSAttrResponseTV.setText(AttributeNameValue + " -is a Reseved Word.");
                    }
                } else {
                    attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
                    saveDCSAttrResponseTV.setText("Please Enter Attribute name.");
                }
            }
        }
        dcsAttributeTabel.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            attributeName = singleDcsAttributeModel.getProperty("AttributeName", selectedRow);
            console.log("attributeName", attributeName);
        });
        // this function is use to delete Dcs Attribute data.
        function deleteDCSAttrData() {
            var createJSONData = {};
            var dcsName = dcsNameCombo.getValue();
            objectKeyGlobal = dcsName;
            if (attributeName != '') {
                createJSONData.EntityName = "DataCollectionSetAttribute";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    DcsName: dcsName,
                    AttributeName: attributeName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type		: "POST",
                    url			: "/" + schemaPackName + "/xsds/designer/DeleteService.xsjs",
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
                        getDcsAttributeSet();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            } else {
                ServerResponse.setText("Please select Attribute Name.");
            }
        }
        // creating layout for DCS.
        dcsModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 5,
            widths: ['200px', '200px', '150px', '110px', '10px']
        });
        dcsModificationLayout.createRow(dcsNameComboLebel, dcsNameCombo);
        dcsModificationLayout.createRow(DCSDescLabel, dcsDescTF);
        dcsModificationLayout.createRow(DCSTypeLabel, dcsTypeDropBox);
        dcsModificationLayout.createRow(saveDcsButton, deleteDcsButton);
        var panel = new sap.ui.commons.Panel({
            text: "Add/Remove DCS Attributes"
        });
        panel.removeAllContent();
        // creating layout for DCS attributes
        var dcsAttributeLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '800px',
            columns: 3,
            widths: ['200px', '200px', '400px']
        });
        dcsAttributeLayout.createRow(addDCSAttrButton, deleteDCSAttrButton, SaveDcsAttributeTable);
        var attrTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrTableMLC.setColSpan(3);
        attrTableMLC.addContent(dcsAttributeTabel);
        dcsAttributeLayout.createRow(attrTableMLC);
        panel.addContent(dcsAttributeLayout);
        var attrPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrPanelMLC.setColSpan(5);
        attrPanelMLC.addContent(panel);
        dcsModificationLayout.createRow(attrPanelMLC);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(5);
        serverResponseMLC.addContent(ServerResponse);
        dcsModificationLayout.createRow(serverResponseMLC);
        return dcsModificationLayout;
    }
});