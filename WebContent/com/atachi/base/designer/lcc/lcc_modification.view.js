function isReservedWord(value) {
    if (reservedWords.indexOf(value) == -1) return true;
    else return false;
}
$("ClearPack.WebContent.com.atachi.base.core.services", "lcc");
sap.ui.jsview("com.atachi.base.designer.lcc.lcc_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.lcc.lcc_modification";
    },
    createContent: function(oController) {
        var lccNameCombo = null;
        var lccNameComboLebel = null;
        var LCCDescLabel = null;
        var lccDescTF = null;
        var LCCTypeLabel = null;
        var lccTypeDropBox = null;
        var saveLccButton = null;
        var deleteLccButton = null;
        var AttributeNameLabel = null;
        var attributeNameTF = null;
        var IsHeaderTextLabel = null;
        var IsHeaderTextCB = null;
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
        var LCCSetLabel = null;
        var LCCSetTF = null;
        var ProcessStepLabel = null;
        var ProcessStepTF = null;
        var isHeaderFlag = "False";
        var lccNameFlag = true;
        var lccDescTFFlag = true;
        var lccAttributeTabel = null;
        var singleLccAttributeModel = new sap.ui.model.json.JSONModel();
        var attributeName = "";
        lccNameCombo = new sap.ui.commons.ComboBox({
            change: function() {
                lccNameFlag = false;
                var currentValue = this.getValue();
                this.setValueState(sap.ui.core.ValueState.Error);
                if (currentValue == '') mbox("ERROR", "Lcc Name", ValidationMessages.ATA_0016_EMPTY);
                else if (currentValue.length > ValidationLimits.ATA_178_LCC_LCC_NAME_MAX_LENGTH) mbox("ERROR", "Lcc Name", ValidationMessages.ATA_0121_LCC_LCC_NAME_MAX_ERROR);
                else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Lcc Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                else if (currentValue.charAt("0") == " ") mbox("ERROR", "Lcc Name", ValidationMessages.ATA_0016_EMPTY);
                else {
                    this.setValueState(sap.ui.core.ValueState.Success);
                    ServerResponse.setText("");
                    lccNameFlag = true;
                }
            }
        });
        createLccComponents();
        if (objectKeyGlobal != 'LCC') {
            lccNameValue = objectKeyGlobal;
            lccNameCombo.setValue(lccNameValue);
            try {
                lccNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                LccName: lccNameValue
            };
        }
        // this function is use for create Lcc and Text field
        // validation
        function createLccComponents() {
            lccNameCombo.setPlaceholder("Enter LCC Name");
            lccNameCombo.setEditable(true);
            lccNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctLcc>lccName}"
            });
            lccNameComboLebel = new sap.ui.commons.Label({
                text: "LCCName:",
                required: true,
                labelFor: "lccNameCombo"
            });
            LCCDescLabel = new sap.ui.commons.Label({
                text: "LCCDesc:",
                labelFor: "lccDescTF"
            });
            // creating text field for LCC Description.
            lccDescTF = new sap.ui.commons.TextField({
                change: function() {
                    lccDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_143_LCC_LCC_DESC_MAX_LENGTH) mbox("ERROR", "Lcc Description", ValidationMessages.ATA_0055_LCC_LCC_DESC_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Lcc Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        lccDescTFFlag = true;
                    }
                }
            });
            lccDescTF.setPlaceholder("Enter Lcc Description");
            lccDescTF.setTooltip("This field should be Alphabet or Numeric");
            LCCTypeLabel = new sap.ui.commons.Label({
                text: "LCCType:",
                required: true,
                labelFor: "lccTypeDropBox"
            });
            // this variable is use to create reasonCodes category dropdownBoX.
            lccTypeDropBox = new sap.ui.commons.DropdownBox({
                maxPopupItems: 9,
                editable: false,
                change : function(){
                	if(lccTypeDropBox.getValue()!="Select"){
                		lccTypeDropBox.setValueState(sap.ui.core.ValueState.Success);
                		return true;
                	}
                }
            });
            
            lccTypeDropBox.setPlaceholder("Select Category");
            lccTypeDropBox.addItem(new sap.ui.core.ListItem({
                text: "Select"
            }));
            for (var index = 0; index < dcsType_Category.length; index++) lccTypeDropBox.addItem(new sap.ui.core.ListItem({
                text: dcsType_Category[index]
            }));
            // creating table for LCC attribute.
            lccAttributeTabel = new sap.ui.table.DataTable({
                visibleRowCount: 6,
                editable: true,
                selectionMode: sap.ui.table.SelectionMode.Single,
                navigationMode: sap.ui.table.NavigationMode.Paginator,
                enableColumnReordering: true,
            });
            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeName");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Attribute Name"
                }),
                template: oControl,
                sortProperty: "AttributeName",
                filterProperty: "AttributeName",
                edit: true
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "IsHeaderText");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Is Header Text"
                }),
                template: oControl,
                sortProperty: "IsHeaderText",
                filterProperty: "IsHeaderText"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "AttributeType");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Attribute Type"
                }),
                template: oControl,
                sortProperty: "AttributeType",
                filterProperty: "AttributeType"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Length");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Length"
                }),
                template: oControl,
                sortProperty: "Length",
                filterProperty: "Length",
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "Precision");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Precision"
                }),
                template: oControl,
                sortProperty: "Precision",
                filterProperty: "Precision"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "LowerLimit");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Lower Limit"
                }),
                template: oControl,
                sortProperty: "LowerLimit",
                filterProperty: "LowerLimit"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "UpperLimit");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Upper Limit"
                }),
                template: oControl,
                sortProperty: "UpperLimit",
                filterProperty: "UpperLimit"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "DefaultValue");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "Default Value"
                }),
                template: oControl,
                sortProperty: "DefaultValue",
                filterProperty: "DefaultValue"
            }));
            oControl = new sap.ui.commons.TextView().bindProperty("text", "LCCSet");
            lccAttributeTabel.addColumn(new sap.ui.table.Column({
                label: new sap.ui.commons.Label({
                    text: "LCCSet"
                }),
                template: oControl,
                sortProperty: "LCCSet",
                filterProperty: "LCCSet"
            }));
            saveLccButton = new sap.ui.commons.Button({
                text : "Add / Modify LCC",
                style: sap.ui.commons.ButtonStyle.Accept,
                press : createLcc
               
            });
            // Delete LCC button
            deleteLccButton = new sap.ui.commons.Button({
                text  : "Remove LCC",
                style : sap.ui.commons.ButtonStyle.Accept,
                press : deleteLcc
            });
            // creating combo box for Lcc Name
            lccNameCombo.attachChange(function() {
                selectedLccName = lccNameCombo.getValue().trim();
                console.log("selectedCombo-" + selectedLccName);
                singleLccModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "LineClearanceCheck";
                oAttributeMapData.Condition = [{
                    ColumnName: "LccName",
                    Value: selectedLccName
                }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type         : "POST",
                    url          : "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType  : "application/json",
                    data         : JSON.stringify(oAttributeMapData),
                    dataType     : "json",
                    beforeSend   : function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        if (data.length > 0) {
                            lccTypeDropBox.setEditable(true);
                            singleLccModel.setData({
                                lccValues: data[0]
                            });
                            console.log('singleLccModel-' + singleLccModel.getJSON());
                            sap.ui.getCore().setModel(singleLccModel, "singleLccModel");
                            lccDescTF.bindValue("singleLccModel>/lccValues/LccDescription");
                            lccTypeDropBox.bindValue("singleLccModel>/lccValues/LccType");
                            if (data[0].ModificationAllowed === "FALSE") {
                                addLCCAttrButton.setEnabled(false);
                                deleteLCCAttrButton.setEnabled(false);
                                SaveLccAttributeTable.setEnabled(false);
                            }
                        } else {
                            lccDescTF.setValue("");
                            lccTypeDropBox.setValue("Select");
                            lccTypeDropBox.setEditable(true);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                getLccAttributeSet();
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
            if (!lccNameFlag || lccNameCombo.getValue() == '') {
                lccNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Lcc Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }else if(lccTypeDropBox.getValue()=="Select"){
            	lccTypeDropBox.setValueState(sap.ui.core.ValueState.Error);
            	mbox("ERROR", "LCC Type", "Please Select The LCC Type");
                return false;
            }else if (!lccDescTFFlag) {
                lccDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        // this function is use to create Lcc
        function createLcc() {
            var createJSONData = {};
            var data = {};
            var lccName = lccNameCombo.getValue().trim();
            objectKeyGlobal = lccName;
            if (verifyInputField()) {
                if (isReservedWord(lccName)) {
                    data.LccName = lccName;
                    data.LccDescription = lccDescTF.getValue();
                    data.LccType = lccTypeDropBox.getValue();
                    createJSONData.EntityName = "LineClearanceCheck";
                    createJSONData.SessionUser = sessionUserId;
                    createJSONData.JSONEntityData = data;
                    createJSONData.KeyData = {
                        LccName: lccName
                    };
                    createJSONData.schemaName = schemaPackName;
                    createJSONData.cdsName = cdsName;
                    ENTITY_BASED_KEY = createJSONData.KeyData;
                    $.ajax({
                        type        : "POST",
                        url         : "/" + schemaPackName + "/xsds/designer/AddOrUpdateService.xsjs",
                        contentType : "application/json",
                        data        : JSON.stringify(createJSONData),
                        dataType    : "json",
                        beforeSend  : function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(response) {
                            console.log("Result==>", response);
                            ServerResponse.setText(response);
                            refreshLCC();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                            else ServerResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    lccNameCombo.setValueState(sap.ui.core.ValueState.Error);
                    ServerResponse.setText(lccName + " is a Reseved Word.");
                }
            } else {
                ServerResponse.setText("Please correct the input fields.");
            }
        }
        // this function is use to refresh the LCC node
        function refreshLCC() {
            var viewData = {};
            viewData.EntityName = "LineClearanceCheck";
            viewData.Projection = {
                LccName: true
            };
            viewData.OrderBy = [{
                ColumnName: "LccName",
                Desc: false
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type        : "POST",
                url         : "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType : "application/json",
                data        : JSON.stringify(viewData),
                dataType    : "json",
                beforeSend  : function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    var lccModel = new sap.ui.model.json.JSONModel();
                    lccModel.setData({
                        lccRows: data
                    });
                    sap.ui.getCore().setModel(lccModel, "lccModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to delete Lcc
        function deleteLcc() {
            var createJSONData = {};
            var lccName = lccNameCombo.getValue();
            objectKeyGlobal = lccName;
            if (verifyInputField()) {
                createJSONData.EntityName = "LineClearanceCheck";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    LccName: lccName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type         : "POST",
                    url          : "/" + schemaPackName + "/xsds/designer/LCCAttrDeleteService.xsjs",
                    contentType  : "application/json",
                    data         : JSON.stringify(createJSONData),
                    dataType     : "json",
                    beforeSend   : function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        refreshLCC();
                        lccDescTF.setValue("");
                        lccTypeDropBox.setValue("");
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
        // this function is use to delete LCC Table.
        function deleteLCCTable() {
            console.log("DownloAD--");
            selectedLccName = lccNameCombo.getValue();
            lccType = lccTypeDropBox.getValue();
            var createJSONData = {};
            createJSONData.LccName = selectedLccName;
            createJSONData.LccType = lccType;
            createJSONData.Cmd = "Delete";
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/CreateLCCTable.xsjs",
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
                    ServerResponse.setText(response);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) {} else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // creating button for add attribute.
        var addLCCAttrButton = new sap.ui.commons.Button({
            text: "Add Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: addLCCAttribute
        });
        // creating delete button for attribute.
        var deleteLCCAttrButton = new sap.ui.commons.Button({
            text: "Delete Attribute",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: deleteLCCAttrData
        });
        // creating button for save LCC table.
        SaveLccAttributeTable = new sap.ui.commons.Button({
            text: "Add/SaveLCCTable",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: LccTableAvailable
        });
        saveLCCAttrResponseTV = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        lccAttrDialog = new sap.ui.commons.Dialog();
        lccAttrDialog.setKeepInWindow(true);
        lccAttrDialog.setTitle("Insert LCC Attribute Items");
        lccAttrDialog.setWidth("530px");
        lccAttrDialog.setHeight("430px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        lccAttrDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            press: closeDialog
        });
        lccAttrDialog.setModal(true);
        lccAttrDialog.addButton(buttonClose);
        lccAttrDialog.setDefaultButton(buttonClose);
        AttributeNameLabel = new sap.ui.commons.Label({
            text: "AttributeName:",
            labelFor: " attributeNameTF"
        });
        attributeNameTF = new sap.ui.commons.TextArea();
        attributeNameTF.setPlaceholder("Enter AttributeName");
        attributeNameTF.setTooltip("This field should be String");
        attributeNameTF.setWidth("300px");
        AttributeTypeLabel = new sap.ui.commons.Label({
            text: " AttributeType:",
            labelFor: " AttributeTypeTF"
        });
        IsHeaderTextLabel = new sap.ui.commons.Label({
            text: "IsHeaderText :",
            labelFor: "IsHeaderText"
        });
        // create check box for certification.
        IsHeaderTextCB = new sap.ui.commons.CheckBox({
            change: function() {
                if (this.getChecked()) {
                    isHeaderFlag = "True";
                } else {
                    isHeaderFlag = "False";
                }
            }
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
        LCCSetLabel = new sap.ui.commons.Label({
            text: " LCCSet:",
            labelFor: " LCCSetTF"
        });
        LCCSetTF = new sap.ui.commons.DropdownBox();
        LCCSetTF.setPlaceholder("Enter LCCSet");
        LCCSetTF.setTooltip("This field must be LCCSet");
        LCCSetTF.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        for (var index = 0; index < pdsSet.length; index++) LCCSetTF.addItem(new sap.ui.core.ListItem({
            text: pdsSet[index]
        }));
        ProcessStepLabel = new sap.ui.commons.Label({
            text: " ProcessStep:",
            labelFor: " ProcessStepTF"
        });
        ProcessStepTF = new sap.ui.commons.DropdownBox();
        ProcessStepTF.setPlaceholder("Enter ProcessStep");
        ProcessStepTF.setTooltip("This field must be ProcessStep");
        var operationTemplate = new sap.ui.core.ListItem({
            text: "{operationunitRows>OperationName}"
        });
        var distinctOperationModel = new sap.ui.model.json.JSONModel();
        var oAttributeMapData = {};
        oAttributeMapData.EntityName = "Operation";
        oAttributeMapData.Projection = {
            OperationName: true
        };
        oAttributeMapData.schemaName = schemaPackName;
        oAttributeMapData.cdsName = cdsName;
        $.ajax({
            type        : "POST",
            url         : "/" + schemaPackName + "/xsds/designer/SelectByQueryDistinctService.xsjs",
            contentType : "application/json",
            data        : JSON.stringify(oAttributeMapData),
            dataType    : "json",
            beforeSend  : function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                console.log('>>>>>>' + data);
                var obj = {};
                obj.OperationName = "Select";
                data.splice(0, 0, obj);
                console.log("data issssss" + data.join());
                distinctOperationModel.setData({
                    operationunitRows: data
                });
                sap.ui.getCore().setModel(distinctOperationModel, "operationunitRows");
                ProcessStepTF.bindItems("operationunitRows>/operationunitRows", operationTemplate);
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                else ServerResponse.setText("Invalid Service Name");
            },
        });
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
        // creating layout for LCC Attribute.
        var lccAttrItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '500px',
            columns: 2,
            widths: ['100px', '400px']
        });
        lccAttrDialog.addContent(lccAttrItemLayout);

        function addLCCAttribute() {
            lccAttrDialog.open();
            IsHeaderTextCB.getChecked(false);
            isHeaderFlag = "False";
            attributeNameTF.setValue("");
            LengthTF.setValue("");
            PrecisionTF.setValue("");
            LowerLimitTF.setValue("");
            UpperLimitTF.setValue("");
            DefaultValueTF.setValue("");
            dataTypeDB.setValue("");
            LCCSetTF.setValue("");
            ProcessStepTF.setValue("");
        }
        var saveLCCAttrDataButton = new sap.ui.commons.Button({
            text: "Save",
            press: saveLCCAttrData
        });
        lccAttrItemLayout.createRow(AttributeNameLabel, attributeNameTF);
        lccAttrItemLayout.createRow(AttributeTypeLabel, dataTypeDB);
        lccAttrItemLayout.createRow(IsHeaderTextLabel, IsHeaderTextCB);
        lccAttrItemLayout.createRow(LengthLabel, LengthTF);
        lccAttrItemLayout.createRow(PrecisionLabel, PrecisionTF);
        lccAttrItemLayout.createRow(LowerLimitLabel, LowerLimitTF);
        lccAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
        lccAttrItemLayout.createRow(UpperLimitLabel, UpperLimitTF);
        lccAttrItemLayout.createRow(DefaultValueLabel, DefaultValueTF);
        lccAttrItemLayout.createRow(LCCSetLabel, LCCSetTF);
        lccAttrItemLayout.createRow(ProcessStepLabel, ProcessStepTF);
        lccAttrItemLayout.createRow(saveLCCAttrDataButton);
        var lccMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        lccMLC.setColSpan(2);
        lccMLC.addContent(saveLCCAttrResponseTV);
        lccAttrItemLayout.createRow(lccMLC);
        // this function is use to get Lcc Attribute.
        function getLccAttributeSet() {
            selectedLccName = lccNameCombo.getValue();
            console.log("selectedCombo-" + selectedLccName);
            var viewFilterData = {};
            viewFilterData.EntityName = "LineClearanceCheckAttribute";
            viewFilterData.Condition = [{
                ColumnName: "LccName",
                Value: selectedLccName
            }];
            viewFilterData.schemaName = schemaPackName;
            viewFilterData.cdsName = cdsName;
            $.ajax({
                type         : "POST",
                url          : "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType  : "application/json",
                data         : JSON.stringify(viewFilterData),
                dataType     : "json",
                beforeSend   : function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log("data--", data);
                    singleLccAttributeModel.setData({
                        lccAttributeValues: data
                    });
                    sap.ui.getCore().setModel(singleLccAttributeModel, "singleLccAttributeModel");
                    lccAttributeTabel.setModel(singleLccAttributeModel);
                    lccAttributeTabel.bindRows("/lccAttributeValues");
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
        TableAvailableDialog.setTitle("LCC Attribute Table");
        TableAvailableDialog.setWidth("500px");
        TableAvailableDialog.setHeight("150px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        TableAvailableDialog.setAutoClose(false);
        var closeButton = new sap.ui.commons.Button({
            text: "Close",
            press: closeTableDialog
        });
        var saveLCCTableButton = new sap.ui.commons.Button({
            text: "Create Table",
            press: saveLccTable
        });
        TableAvailableDialog.setDefaultButton(buttonClose);
        DefaultValueLabel = new sap.ui.commons.Label({
            text: " DefaultValue:",
            labelFor: " DefaultValueTF"
        });
        WarningTF = new sap.ui.commons.Label({
            text: "All the data will be lost if you Recreate this LCC Table"
        });

        function closeTableDialog() {
            TableAvailableDialog.close();
        }
        // creating layout for LCC Table.
        var lccTableLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '500px',
            columns: 2,
            widths: ['250px', '250px']
        });
        TableAvailableDialog.addContent(lccTableLayout);
        lccTableLayout.createRow(WarningTF);
        lccTableLayout.createRow(saveLCCTableButton);
        lccTableLayout.createRow(closeButton);
        // this function is use to test availability of Run time LCC Table.
        function LccTableAvailable() {
            console.log("Table availability.");
            selectedLccName = lccNameCombo.getValue();
            var createJSONData = {};
            createJSONData.LccName = selectedLccName;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type         : "POST",
                url          : "/" + schemaPackName + "/xsds/designer/IsLCCTableAvailable.xsjs",
                contentType  : "application/json",
                data         : JSON.stringify(createJSONData),
                dataType     : "json",
                beforeSend   : function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(response) {
                    console.log("Result==>", response);
                    if (response == "AVAILABLE") {
                        TableAvailableDialog.open();
                    } else saveLccTable();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        // this function is use to save LCC Table.
        function saveLccTable() {
            console.log("DownloAD--");
            selectedLccName = lccNameCombo.getValue();
            lccType = lccTypeDropBox.getValue();
            var createJSONData = {};
            createJSONData.LccName = selectedLccName;
            createJSONData.LccType = lccType;
            createJSONData.schemaName = schemaPackName;
            createJSONData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/CreateLCCTable.xsjs",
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
                    if (response == "Laptop Deleted and Created Sucessfully.") {
                        lccTableDialog.open();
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
        // this function is use to open Dialog box for LCC attribute.
        function saveLCCAttrData() {
            lccName = lccNameCombo.getValue();
            if (lccName != '') {
                saveLCCAttributeData();
            } else {
                ServerResponse.setText("First Create LCC.");
            }
        }
        // this funtion is use to varify Lcc Attribute.
        function verifyAttibuteField() {
            var dataType = dataTypeDB.getValue();
            var LCCSet = LCCSetTF.getValue();
            var Process = ProcessStepTF.getValue();
            console.log("dat", dataTypeDB.getValue());
            if (attributeNameTF.getValue().trim() == "") {
                mbox("ERROR", "LCC Attribute Name", "Field Should not be Empty");
                return false;
            } else if (dataType == "Select") {
                mbox("ERROR", "LCC Attribute Type", "Please Select the Data Type");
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
            } else if (dataType == "Integer") {
                if (LowerLimitTF.getValue().trim() == "") {
                    mbox("ERROR", "LowerLimit", "Field Should not be Empty");
                    return false;
                } else if (UpperLimitTF.getValue().trim() == "") {
                    mbox("ERROR", "UpperLimit", "Field Should not be Empty");
                    return false;
                }
                if (!LowerLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "LowerLimit", "Field Should be Integer Values");
                    return false;
                } else if (!UpperLimitTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "UpperLimit", "Field Should be Integer Values");
                    return false;
                } else if (LowerLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
                    return false;
                } else if (UpperLimitTF.getValue().length > ValidationLimits.ATA_168_APP_MAX_LENGTH) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be less than 8 charecter");
                    return false;
                } else if (parseInt(LowerLimitTF.getValue()) >= parseInt(UpperLimitTF.getValue())) {
                    mbox("ERROR", "LowerLimit", "LowerLimit Should be Lessthan Upper Limit");
                    return false;
                }
                if (DefaultValueTF.getValue().trim() == "") {
                    mbox("ERROR", "Default Value", "Field Should not be Empty");
                    return false;
                } else if (!DefaultValueTF.getValue().match(ValidationRegex.ATA_202_NUMERIC)) {
                    mbox("ERROR", "Default Value", "Field Should not be Empty");
                    return false;
                } else if (parseInt(DefaultValueTF.getValue()) < parseInt(LowerLimitTF.getValue())) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                } else if (parseInt(DefaultValueTF.getValue()) > parseInt(UpperLimitTF.getValue())) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                }
            } else if (dataType == "DecimalFloat") {
                if (LowerLimitTF.getValue().trim() == "") {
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
                } else if ((parseFloat(DefaultValueTF.getValue()) < parseFloat(LowerLimitTF.getValue())) && (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue()))) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                } else if (parseFloat(DefaultValueTF.getValue()) > parseFloat(UpperLimitTF.getValue())) {
                    mbox("ERROR", "Default Value", "Please Enter the Values Within The Limit");
                    return false;
                }
            }
            if (LCCSet == "Select") {
                mbox("ERROR", "LCC Set", "Please Select the LCC Set");
                return false;
            } else if (Process == "Select") {
                mbox("ERROR", "Process Step", "Please Select the Process Step");
                return false;
            }
            return true;
        }
        // this function is use to save LCC Attribute Data.
        function saveLCCAttributeData() {
            if (verifyAttibuteField()) {
                lccName = lccNameCombo.getValue();
                var AttributeNameValue = attributeNameTF.getValue();
                var selectedKey = dataTypeDB.getSelectedKey();
                var createJSONData = {};
                var data = {};
                if (AttributeNameValue != '') {
                    if (isReservedWord(AttributeNameValue)) {
                        if (selectedKey != '') {
                            data.LccName = lccName;
                            data.AttributeName = AttributeNameValue;
                            data.IsHeaderText = isHeaderFlag;
                            data.AttributeType = selectedKey;
                            data.DefaultValue = DefaultValueTF.getValue();
                            data.LCCSet = LCCSetTF.getValue();
                            data.ProcessStep = ProcessStepTF.getValue();
                            createJSONData.EntityName = "LineClearanceCheckAttribute";
                            createJSONData.SessionUser = sessionUserId;
                            createJSONData.KeyData = {
                                LccName: lccName,
                                AttributeName: AttributeNameValue,
                                LCCSet: LCCSetTF.getValue()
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
                                    saveLCCAttrResponseTV.setText("Length Must be Numeric and Greater Than Zero.");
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
                                    saveLCCAttrResponseTV.setText("LowerLimit , UpperLimit and DefaultLimitField Should Be Decimal Float Value.");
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
                                    saveLCCAttrResponseTV.setText(" LowerLimit and UpperLimit Field Should Be Decimal Float Value.");
                                }
                            }
                            if (flag) {
                                createJSONData.JSONEntityData = data;
                                createJSONData.schemaName = schemaPackName;
                                createJSONData.cdsName = cdsName;
                                $.ajax({
                                    type        : "POST",
                                    url         : "/" + schemaPackName + "/xsds/designer/AddOrUpdateLCCService.xsjs",
                                    contentType : "application/json",
                                    data        : JSON.stringify(createJSONData),
                                    dataType    : "json",
                                    beforeSend  : function(data) {
                                        sap.ui.core.BusyIndicator.show(0);
                                    },
                                    complete: function(data) {
                                        sap.ui.core.BusyIndicator.hide();
                                    },
                                    success: function(response) {
                                        console.log("Result==>", response);
                                        ServerResponse.setText(response);
                                        getLccAttributeSet();
                                        lccAttrDialog.close();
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
                            saveLCCAttrResponseTV.setText("Please select  Attribute Type.");
                        }
                    } else {
                        attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
                        saveLCCAttrResponseTV.setText(AttributeNameValue + " -is a Reseved Word.");
                    }
                } else {
                    attributeNameTF.setValueState(sap.ui.core.ValueState.Error);
                    saveLCCAttrResponseTV.setText("Please Enter Attribute name.");
                }
            }
        }
        lccAttributeTabel.attachRowSelect(function(event) {
            var selectedRow = event.getParameter("rowContext");
            console.log('selectedRow-' + selectedRow);
            attributeName = singleLccAttributeModel.getProperty("AttributeName", selectedRow);
            console.log("attributeName", attributeName);
        });
        // this function is use to delete Lcc Attribute data.
        function deleteLCCAttrData() {
            var createJSONData = {};
            var lccName = lccNameCombo.getValue();
            objectKeyGlobal = lccName;
            if (attributeName != '') {
                createJSONData.EntityName = "LineClearanceCheckAttribute";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.KeyData = {
                    LccName: lccName,
                    AttributeName: attributeName,
                    LCCSet: LCCSetTF.getValue()
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                ENTITY_BASED_KEY = createJSONData.KeyData;
                $.ajax({
                    type        : "POST",
                    url         : "/" + schemaPackName + "/xsds/designer/DeleteServicePDS.xsjs",
                    contentType : "application/json",
                    data        : JSON.stringify(createJSONData),
                    dataType    : "json",
                    beforeSend  : function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(response);
                        getLccAttributeSet();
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
        // creating layout for LCC.
        lccModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '680px',
            columns: 5,
            widths: ['200px', '200px', '150px', '110px', '10px']
        });
        lccModificationLayout.createRow(lccNameComboLebel, lccNameCombo);
        lccModificationLayout.createRow(LCCDescLabel, lccDescTF);
        lccModificationLayout.createRow(LCCTypeLabel, lccTypeDropBox);
        lccModificationLayout.createRow(saveLccButton, deleteLccButton);
        var panel = new sap.ui.commons.Panel({
            text: "Add/Remove LCC Attributes"
        });
        panel.removeAllContent();
        // creating layout for LCC attributes
        var lccAttributeLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '800px',
            columns: 3,
            widths: ['200px', '200px', '400px']
        });
        lccAttributeLayout.createRow(addLCCAttrButton, deleteLCCAttrButton);
        var attrTableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrTableMLC.setColSpan(3);
        attrTableMLC.addContent(lccAttributeTabel);
        lccAttributeLayout.createRow(attrTableMLC);
        panel.addContent(lccAttributeLayout);
        var attrPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        attrPanelMLC.setColSpan(5);
        attrPanelMLC.addContent(panel);
        lccModificationLayout.createRow(attrPanelMLC);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(5);
        serverResponseMLC.addContent(ServerResponse);
        lccModificationLayout.createRow(serverResponseMLC);
        return lccModificationLayout;
    }
});