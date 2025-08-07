ValidationRegex = {
    ATA_201_ALPHA_NUMERIC: /^[a-z0-9._ ]*$/i,
    ATA_202_NUMERIC: /^[0-9 ]*$/,
    ATA_203_ALPHABETS: /^[a-z ]*$/i,
    ATA_204_EMAIL: /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
    ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
    ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION: /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
    // ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-.
    // ]?([0-9]{6})$/,
    ATA_207_PLUS_SYMBOL_WITH_NUMBER: /^\+?[0-9 ]*$/,
};
sap.ui.jsview("com.atachi.base.shopfloor.bmr.GETYCR", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.GETYCR";
    },
    createContent: function(oController) {
        try {
            var recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            var layout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1070px',
                columns: 8,
                widths: ['200px', '200px', '200px', '200px', '200px', '30px', '30px', '10px']
            });
            var setNameCommon = null;
            var commonActionName = null;
            var layoutInner = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1060px',
                columns: 7,
                widths: ['200px', '200px', '200px', '200px', '200px', '30px', '30px']
            });
            var dataMap = {};
            var YCRSetArray = [];
            var allFormula = [];
            var valueMap = {};

            function initProcessDataSet() {
                valueMap = {};
                sap.ui.core.BusyIndicator.show(0);
                console.log("in initprocessdata..........");
                var viewData = {};
                viewData.EntityName = "YCRAttribute";
                viewData.Condition = [{
                    ColumnName: "YcrName",
                    Value: "PRODUCTION"
                }];
                viewData.OrderBy = [{
                    ColumnName: "YCRSet",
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
                    success: function(data) {
                        layoutInner.removeAllRows();
                        YCRSetArray = [];
                        console.log("data isssssssss...." + data);
                        if (data != null && data.length > 0) {
                            var tmpSet = data[0].YCRSet;
                            var pdsObject = {};
                            var pdsItemArr = [];
                            for (var indexSet = 0; indexSet < data.length; indexSet++) {
                                if (tmpSet == data[indexSet].YCRSet) {
                                    pdsItemArr[pdsItemArr.length] = data[indexSet];
                                } else {
                                    pdsObject.Items = pdsItemArr;
                                    YCRSetArray[YCRSetArray.length] = pdsObject;
                                    pdsObject = {};
                                    pdsItemArr = [];
                                    pdsItemArr[pdsItemArr.length] = data[indexSet];
                                    tmpSet = data[indexSet].YCRSet;
                                }
                            }
                            pdsObject.Items = pdsItemArr;
                            YCRSetArray[YCRSetArray.length] = pdsObject;
                            console.log("All PDS Items gropedBy Set=", YCRSetArray);

                            function setPlaceHolders(textField, currentObj) {
                                var str = "";
                                if (currentObj.AttributeType == "Integer") str = "Integer[" + currentObj.LowerLimit + " - " + currentObj.UpperLimit + "]";
                                else if (currentObj.AttributeType == "String") var str = "String( " + currentObj.Length + " )";
                                textField.setPlaceholder(str);
                            }
                            var flagvalue = true;
                            var ycrviewData = {};
                            ycrviewData.BatchNumber = "LOT10000017";
                            ycrviewData.YCRName = "RECONCILATION OF FILLED CAPSULES";
                            ycrviewData.OperationName = "Pass Box";
                            ycrviewData.len = 4;
                            ycrviewData.schemaName = schemaPackName;
                            ycrviewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/shopfloor/RetrieveYCRBMR.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(ycrviewData),
                                dataType: "json",
                                beforeSend: function(data) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(datavalue) {
                                    if (datavalue.length > 0) {
                                        flagvalue = true;
                                    } else {
                                        flagvalue = false;
                                    }
                                    var tempSetName = YCRSetArray[0].Items[0].YCRSet;
                                    console.log("sample", datavalue);
                                    for (var rootIndex = 0; rootIndex < YCRSetArray.length; rootIndex++) {
                                        var pdsItemLayout = new sap.ui.commons.layout.MatrixLayout({
                                            width: '740px',
                                            columns: 4,
                                            widths: ['160px', '160px', '160px', '160px']
                                        });
                                        var setName = "";
                                        var modifiedPDS = YCRSetArray[rootIndex].Items;
                                        console.log("modifiedPDS", modifiedPDS);
                                        dataMap[setName] = rootIndex;
                                        for (var index = 0; index < modifiedPDS.length; index++) {
                                            setName = modifiedPDS[index].YCRSet;
                                            dataMap[setName] = rootIndex;
                                            //flagvalue =false;
                                            //tempSetName = setName;
                                            console.log("setName........", setName);
                                            console.log("rootIndex.........", rootIndex);
                                            console.log("rootIndex........", modifiedPDS[index].AttributeName);
                                            var textTF = null;
                                            if (modifiedPDS[index].AttributeName != undefined && modifiedPDS[index].AttributeName != "") {
                                                var label = new sap.ui.commons.Label().setText(modifiedPDS[index].AttributeName);
                                                var formulaLable = new sap.ui.commons.Label().setText(modifiedPDS[index].Formula);
                                                //var textTF = null;
                                                var attrNameString = modifiedPDS[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 100);
                                                attrNameString = attrNameString + modifiedPDS[index].YCRSet + "i" + "YCR";
                                                var textTF = sap.ui.getCore().byId(attrNameString);
                                                if (textTF == undefined || textTF == null) {
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF = new sap.ui.commons.DatePicker(attrNameString, {
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        if (modifiedPDS[index].IsCalculatedValue == "True") {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                editable: false,
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("First changeeeeeeee");
                                                                    if (this.getValue() == '') {
                                                                        mbox("ERROR", "textTF", "Please Enter the field");
                                                                    }
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                }
                                                            });
                                                            var cureentAlpha = attrNameString.substring(0, 1);
                                                            var jsonObj = {
                                                                Alpha: cureentAlpha,
                                                                Formula: modifiedPDS[index].Formula,
                                                                id: attrNameString
                                                            };
                                                            allFormula[allFormula.length] = jsonObj;
                                                        } else {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("second changeeeeeeee");
                                                                    if (this.getValue() == '' || this.getValue() == null) {
                                                                        mbox("ERROR", " ", "Please Enter the field");
                                                                    }
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                    for (var fIndex = 0; allFormula.length > fIndex; fIndex++) {
                                                                        var formulaString = allFormula[fIndex].Formula;
                                                                        var tempFormla = formulaString;
                                                                        for (var key in valueMap) {
                                                                            console.log("Before Replaced Value" + tempFormla);
                                                                            tempFormla = tempFormla.split(key).join(valueMap[key]);
                                                                            console.log("Replaced Formula" + tempFormla);
                                                                            var textNewTF = sap.ui.getCore().byId(allFormula[fIndex].id);
                                                                            try {
                                                                                var calValue = eval(tempFormla);
                                                                                console.log("Replaced Value" + calValue);
                                                                                textNewTF.setValue(parseFloat(calValue).toFixed(2));
                                                                                textNewTF.fireChange();
                                                                            } catch (e) {
                                                                                textNewTF.setValue("");
                                                                                console.log("ERROR:" + e.message);
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            });
                                                        }
                                                        setPlaceHolders(textTF, modifiedPDS[index]);
                                                    }
                                                } else {
                                                    textTF.destroy();
                                                    if (modifiedPDS[index].AttributeType == "LocalDate") {
                                                        textTF = new sap.ui.commons.DatePicker(attrNameString, {
                                                            width: "10em",
                                                            value: {
                                                                path: "/dateValue",
                                                                type: new sap.ui.model.type.Date({
                                                                    pattern: "yyyy-MM-dd"
                                                                })
                                                            }
                                                        });
                                                    } else {
                                                        if (modifiedPDS[index].IsCalculatedValue == "True") {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                editable: false,
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("Third changeeeeeeee");
                                                                    if (this.getValue() == '') {
                                                                        mbox("ERROR", "textTF", "Please Enter the field");
                                                                    }
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                }
                                                            });
                                                            var cureentAlpha = attrNameString.substring(0, 1);
                                                            var jsonObj = {
                                                                Alpha: cureentAlpha,
                                                                Formula: modifiedPDS[index].Formula,
                                                                id: attrNameString
                                                            };
                                                            allFormula[allFormula.length] = jsonObj;
                                                        } else {
                                                            textTF = new sap.ui.commons.TextField(attrNameString, {
                                                                change: function() {
                                                                    var temp = this.getId();
                                                                    console.log("temp" + temp);
                                                                    var cureentAlpha = temp.substring(0, 1);
                                                                    valueMap[cureentAlpha] = this.getValue();
                                                                    console.log("Fourth changeeeeeeee");
                                                                    if (this.getValue() == '') {
                                                                        mbox("ERROR", "textTF", "Please Enter the field");
                                                                    }
                                                                    //valueMap[cureentAlpha] = Math.round(this.getValue());
                                                                    console.log("cureentAlpha=" + cureentAlpha + ",Value=" + this.getValue());
                                                                    for (var fIndex = 0; allFormula.length > fIndex; fIndex++) {
                                                                        var formulaString = allFormula[fIndex].Formula;
                                                                        var tempFormla = formulaString;
                                                                        for (var key in valueMap) {
                                                                            console.log("Before Replaced Value" + tempFormla);
                                                                            tempFormla = tempFormla.split(key).join(valueMap[key]);
                                                                            console.log("Replaced Value" + tempFormla);
                                                                            var textNewTF = sap.ui.getCore().byId(allFormula[fIndex].id);
                                                                            try {
                                                                                var calValue = eval(tempFormla);
                                                                                console.log("Replaced Value" + calValue);
                                                                                textNewTF.setValue(parseFloat(calValue).toFixed(2));
                                                                                textNewTF.fireChange();
                                                                            } catch (e) {
                                                                                textNewTF.setValue("");
                                                                                console.log("ERROR:" + e.message);
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            });
                                                        }
                                                        setPlaceHolders(textTF, modifiedPDS[index]);
                                                    }
                                                }
                                                var lableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                                lableMLC.setColSpan(2);
                                                lableMLC.setHAlign(sap.ui.commons.layout.HAlign.Right);
                                                lableMLC.addContent(label);
                                                console.log("rootIndex", modifiedPDS[index].AttributeName);
                                                textTF.setValue("");
                                                pdsItemLayout.createRow(lableMLC, formulaLable, textTF);
                                                console.log("textfield value is................" + textTF.getValue());
                                            }
                                        }
                                        //completePDSButton.setEnabled(false);
                                        var saveButton = new sap.ui.commons.Button({
                                            text: "Save ",
                                            //style : sap.ui.commons.ButtonStyle.Accept,
                                            press: function() {
                                                var obj = {};
                                                //startProcessData(this.getText().substring(6, this.getText().length));
                                                obj.PerformSpecks = valueMap["A"];
                                                if (obj.PerformSpecks == '' || obj.PerformSpecks == null) {
                                                    mbox("ERROR", "textTF", "Please Enter the PerformSpecks field");
                                                }
                                                obj.AVGWt = parseFloat(valueMap["B"]);
                                                console.log("obj.AVGWt is..........." + obj.AVGWt);
                                                obj.NoOfCavitiesPlannned = parseInt(valueMap["C"]);
                                                obj.NoOfCavitiesActual = parseInt(valueMap["D"]);
                                                obj.CycteTimeinSec = parseFloat(valueMap["E"]);
                                                obj.PSC = parseFloat(valueMap["F"]);
                                                obj.PP = parseFloat(valueMap["G"]);
                                                obj.ASC = parseFloat(valueMap["H"]);
                                                obj.AP = parseFloat(valueMap["I"]);
                                                obj.PhysicalWeightsA = parseFloat(valueMap["J"]);
                                                obj.PhysicalWeightsB = parseFloat(valueMap["K"]);
                                                obj.PhysicalWeightsR = parseFloat(valueMap["L"]);
                                                obj.PhysicalWeightsL = parseFloat(valueMap["M"]);
                                                obj.NR = valueMap["N"];
                                                obj.Shift = valueMap["O"];
                                                obj.Equipmentname = EQUIPMENT_NAME;
                                                obj.Shift = SHIFT;
                                                obj.Unit = UNIT;
                                                obj.CollectedOn = COLLECTED_DATE;
                                                console.log("hiiiiiiiiiiiiiiiiiiiiiiiiii" + obj.CollectedOn)
                                                console.log("equipment name is........." + EQUIPMENT_NAME);
                                                var json = {};
                                                json.Entity = "DataCollectionSetLog";
                                                json.EntityObject = obj;
                                                json.schemaName = schemaPackName;
                                                json.cdsName = cdsName;
                                                $.ajax({
                                                    type: "POST",
                                                    url: "/" + schemaPackName + "/xsds/shopfloor/AddDCSLog.xsjs",
                                                    contentType: "application/json",
                                                    data: JSON.stringify(json),
                                                    dataType: "json",
                                                    beforeSend: function(data) {
                                                        sap.ui.core.BusyIndicator.show(0);
                                                    },
                                                    complete: function(data) {
                                                        sap.ui.core.BusyIndicator.hide();
                                                    },
                                                    success: function(datavalue) {
                                                        console.log("data", datavalue);
                                                        //initProcessDataSet();
                                                        ycrViewMLC1.removeAllContent();
                                                        for (var i = 0; i < button.length; i++) {
                                                            button[i].setEnabled(true);
                                                            //button[i].addStyleClass("green");
                                                            button[i].setStyled(true);
                                                        }
                                                        //textTF.setValue("");
                                                    },
                                                    error: function(response) {
                                                        console.log("Request Failed==>", response);
                                                    }
                                                });
                                            }
                                        });
                                        console.log("flag", flagvalue);
                                        console.log("t", flagvalue);
                                        var serverResponseTV1 = sap.ui.getCore().byId("TV1" + setName);
                                        if (serverResponseTV1 == undefined) serverResponseTV1 = new sap.ui.commons.TextView("TV1" + setName, {
                                            design: sap.ui.commons.TextViewDesign.H5
                                        });
                                        serverResponseTV1.setText("");
                                        var serverResponseTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        serverResponseTVMLC.setColSpan(7);
                                        serverResponseTVMLC.addContent(serverResponseTV1);
                                        pdsItemLayout.createRow(serverResponseTVMLC);
                                        //pdsItemLayout.createRow(startPDSButton, completePDSButton, eSignPDSButton, checkPDSButton);
                                        pdsItemLayout.createRow(saveButton);
                                        var panel = new sap.ui.commons.Panel();
                                        panel.setText(setName);
                                        panel.addContent(pdsItemLayout);
                                        var pdsItemMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                        pdsItemMLC.setColSpan(7);
                                        pdsItemMLC.addContent(panel);
                                        layoutInner.createRow(pdsItemMLC);
                                    }
                                }
                            });
                        } else {
                            //mbox("INFO", "Process Data Set Not Available", "There is no PDS Attributes available for this operation " + SHOPFLOOR_OPERATION_NAME);
                        }
                    }
                });
            }
            var layoutInnerMLC = new sap.ui.commons.layout.MatrixLayoutCell();
            layoutInnerMLC.setColSpan(7);
            layoutInnerMLC.addContent(layoutInner);
            layout.createRow(layoutInnerMLC);
            initProcessDataSet();
            return layout;
        } catch (exception) {
            console.log(exception.message);
            sap.ui.core.BusyIndicator.hide();
        }
    }
});