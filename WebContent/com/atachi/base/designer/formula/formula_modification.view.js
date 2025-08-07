sap.ui.jsview("com.atachi.base.designer.formula.formula_modification", {
    getControllerName: function() {
        return "com.atachi.base.designer.formula.formula_modification";
    },
    createContent: function(oController) {
        var formulaNameCombo = null;
        var formulaNameComboLebel = null;
        var formulaDescLabel = null;
        var formulaDescTF = null;
        var createFormulaButton = null;
        var deleteFormulaButton = null;
        formulaNameFlag = true;
        formulaDescTFFlag = true;
        var formula = "";
        var formulaLabel = new sap.ui.commons.Label({
            text: "Generated Formula :",
            labelFor: "formulaCB",
        });
        var formulaCB = new sap.ui.commons.TextField();
        var constructFormulaButton = new sap.ui.commons.Button({
            text: "Construct Formula",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                formulaDialog.open();
            }
        });
        createFormulaComponents();
        setLayouts();
        if (objectKeyGlobal != 'Formula') {
            formulaNameValue = objectKeyGlobal;
            formulaNameCombo.setValue(formulaNameValue);
            try {
                formulaNameCombo.fireChange();
            } catch (exception) {
                console.log("Ignore this Message=" + exception.message);
            }
            ENTITY_BASED_KEY = {
                FormulaName: objectKeyGlobal
            };
        }
        function createFormulaComponents() {
            formulaNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    formulaNameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", "Formula Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", "Formula Name", ValidationMessages.ATA_0130_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", "Formula Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Formula Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        ServerResponse.setText("");
                        formulaNameFlag = true;
                    }
                    AttributeSetView = sap.ui.view({
                        viewName: "com.atachi.base.designer.home.attribute_set_modification",
                        type: sap.ui.core.mvc.ViewType.JS
                    });
                    AttributeSetPanel.removeAllContent();
                    AttributeSetPanel.addContent(AttributeSetView);
                }
            });
            formulaNameCombo.setPlaceholder("Enter Formula Name");
            formulaNameCombo.setTooltip("This field should be Alphabet");
            formulaNameCombo.setEditable(true);
            formulaNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctFormula>FormulaName}"
            });
            formulaNameComboLebel = new sap.ui.commons.Label({
                text: "Formula Name:",
                required: true,
                labelFor: "formulaNameCombo"
            });
            formulaDescLabel = new sap.ui.commons.Label({
                text: "Formula Desc:",
                labelFor: "formulaDescTF"
            });
            formulaDescTF = new sap.ui.commons.TextField({
                change: function() {
                    formulaDescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", "Formula Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", "Formula Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        formulaDescTFFlag = true;
                    }
                }
            });
            formulaDescTF.setPlaceholder("Enter Formula Description");
            formulaDescTF.setTooltip("This field must be Alpha Numeric");
            createFormulaButton = new sap.ui.commons.Button({
                text: "Add / Modify Formula",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: createFormula
            });
            deleteFormulaButton = new sap.ui.commons.Button({
                text: "Remove Formula",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: deleteFormula
            });
            formulaNameCombo.attachChange(function() {
                selectedFormulaName = formulaNameCombo.getValue();
                console.log("selectedCombo-" + selectedFormulaName);
                singleFormulaModel = new sap.ui.model.json.JSONModel();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "Formula";
                oAttributeMapData.Condition = [{
                    ColumnName: "FormulaName",
                    Value: selectedFormulaName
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
                    success: function(data) {
                        if (data != "") {
                            singleFormulaModel.setData({
                                formulaValues: data[0]
                            });
                            console.log('singleFormulaModel-' + singleFormulaModel.getJSON());
                            sap.ui.getCore().setModel(singleFormulaModel, "singleFormulaModel");
                            formulaDescTF.bindValue("singleFormulaModel>/formulaValues/FormulaDescription");
                            formulaCB.bindValue("singleFormulaModel>/formulaValues/Formula");
                        } else {
                            formulaDescTF.setValue("");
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
        var parameterDropBox = new sap.ui.commons.DropdownBox({
            maxPopupItems: 9
        });
        parameterDropBox.setPlaceholder("Select Attribute");    
        var sndata={};
        sndata.schemaName = schemaPackName;
        sndata.cdsName = cdsName;
        $.ajax({
            type		: "POST",
            url			: "/"+schemaPackName+"/xsds/shopfloor/GetColumnNamesService.xsjs",
            contentType	: "application/json",
            data		: JSON.stringify(sndata),
            dataType	: "json",
            success		: function(data) {
                for (var index = 0; index < data.length; index++) {
                    var str = data[index].TABLE_NAME;
                    str = str.substring(str.indexOf(".") + 1, str.length);
                    parameterDropBox.addItem(new sap.ui.core.ListItem({
                        text: str + "__" + data[index].COLUMN_NAME
                    }));
                }
            }
        });
       
        var formulaDialog = new sap.ui.commons.Dialog();
        formulaDialog.setKeepInWindow(true);
        formulaDialog.setTitle("Generate Formula");
        formulaDialog.setModal(true);
        formulaDialog.setWidth("530px");
        formulaDialog.setHeight("200px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        formulaDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            press: closeDialog
        });
        formulaDialog.addButton(buttonClose);
        formulaDialog.setDefaultButton(buttonClose);
        initializeFormulaDialog();

        function initializeFormulaDialog() {
            var formulaLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '480px',
                columns: 4,
                widths: ['160px', '100px', '100px', '100px']
            });
            var symbolLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '385px',
                columns: 7,
                widths: ['55px', '55px', '55px', '55px', '55px', '55px', '55px']
            });
            var additionButton = new sap.ui.commons.Button({
                text: "+",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "+";
                    formulaDisplay.setValue(formula);
                }
            });
            var subtractionButton = new sap.ui.commons.Button({
                text: "-",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "-";
                    formulaDisplay.setValue(formula);
                }
            });
            var multipleButton = new sap.ui.commons.Button({
                text: "x",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "*";
                    formulaDisplay.setValue(formula);
                }
            });
            var divisionButton = new sap.ui.commons.Button({
                text: "/",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "/";
                    formulaDisplay.setValue(formula);
                }
            });
            var openBraketButton = new sap.ui.commons.Button({
                text: "(",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "(";
                    formulaDisplay.setValue(formula);
                }
            });
            var closeBraketButton = new sap.ui.commons.Button({
                text: ")",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += ")";
                    formulaDisplay.setValue(formula);
                }
            });
            var percentButton = new sap.ui.commons.Button({
                text: "%",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula += "%";
                    formulaDisplay.setValue(formula);
                }
            });
            var addFormulaButton = new sap.ui.commons.Button({
                text: "FINISH",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formulaCB.setValue(formulaDisplay.getValue());
                    formulaDialog.close();
                }
            });
            var addSymButton = new sap.ui.commons.Button({
                text: "ADD",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    var temp = parameterDropBox.getValue();
                    formula += temp;
                    formulaDisplay.setValue(formula);
                }
            });
            var removeSymButton = new sap.ui.commons.Button({
                text: "REMOVE",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula = formula.substring(0, formula.length - 1);
                    formulaDisplay.setValue(formula);
                }
            });
            var clearAllFormula = new sap.ui.commons.Button({
                text: "CLEAR",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: function() {
                    formula = "";
                    formulaDisplay.setValue(formula);
                }
            });
            var formula = "";
            var formulaDisplay = new sap.ui.commons.TextArea({
                width: "345px",
                liveChange: function() {
                    formula = this.value;
                }
            });
            formulaDisplay.setPlaceholder("Generated Formula");
            var parameterLabel = new sap.ui.commons.Label({
                text: "Attributes:",
                labelFor: "parameterDropBox"
            });
            var formulaDisplayMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            formulaDisplayMLC.setColSpan(3);
            formulaDisplayMLC.addContent(formulaDisplay);
            formulaLayout.createRow(formulaDisplayMLC, addFormulaButton);
            formulaLayout.createRow(parameterDropBox, addSymButton, clearAllFormula);
            symbolLayout.createRow(openBraketButton, closeBraketButton, additionButton, subtractionButton, multipleButton, divisionButton, percentButton);
            formulaDialog.addContent(formulaLayout);
            formulaDialog.addContent(symbolLayout);
        }
        function verifyInputField() {
            if (!formulaNameFlag || formulaNameCombo.getValue() == '') {
                formulaNameCombo.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Formula Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!formulaDescTFFlag) {
                formulaDescTF.setValueState(sap.ui.core.ValueState.Error);
                return false;
            }
            return true;
        }
        function createFormula() {
            var createJSONData = {};
            var data = {};
            var formulaName = formulaNameCombo.getValue().trim();
            objectKeyGlobal = formulaName;
            if (verifyInputField()) {
                data.FormulaName = formulaName;
                data.FormulaDescription = formulaDescTF.getValue();
                data.Formula = formulaCB.getValue();
                createJSONData.EntityName = "Formula";
                createJSONData.SessionUser = sessionUserId;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    FormulaName: formulaName
                };
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;

                ENTITY_BASED_KEY = createJSONData.KeyData;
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
                    success: function(response) {
                        console.log("Result==>", response);
                        ServerResponse.setText(JSON.stringify(response));
                        refreshFormula();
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
        function deleteFormula() {
            var deleteJSONData = {};
            var formulaName = formulaNameCombo.getValue();
            objectKeyGlobal = formulaName;
            deleteJSONData.EntityName = "Formula";
            deleteJSONData.SessionUser = sessionUserId;
            deleteJSONData.KeyData = {
                FormulaName: formulaName
            };
            deleteJSONData.schemaName = schemaPackName;
            deleteJSONData.cdsName = cdsName;

            ENTITY_BASED_KEY = deleteJSONData.KeyData;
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
                    refreshFormula();
                    formulaNameCombo.setValue("");
                    formulaDescTF.setValue("");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function refreshFormula() {
            var viewData = {};
            viewData.EntityName = "Formula";
            viewData.Projection = {
                FormulaName: true
            };
            viewData.OrderBy = [{
                ColumnName: "FormulaName",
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
                success: function(response) {
                    console.log("Result==>", response);
                    var formulaModel = new sap.ui.model.json.JSONModel();
                    formulaModel.setData({
                        formulaRows: response
                    });
                    sap.ui.getCore().setModel(formulaModel, "formulaModel");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        function setLayouts() {
            formulaModificationLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '680px',
                columns: 5,
                widths: ['200px', '200px', '150px', '110px', '10px']
            });
            formulaModificationLayout.createRow(formulaNameComboLebel, formulaNameCombo);
            formulaModificationLayout.createRow(formulaDescLabel, formulaDescTF);
            formulaModificationLayout.createRow(formulaLabel, formulaCB, constructFormulaButton);
            formulaModificationLayout.createRow(createFormulaButton, deleteFormulaButton);
            serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            serverResponseMLC.setColSpan(4);
            serverResponseMLC.addContent(ServerResponse);
            formulaModificationLayout.createRow(serverResponseMLC);
        }
        return formulaModificationLayout;
    }
});