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
sap.ui.jsview("com.atachi.base.shopfloor.bmr.YCR", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.YCR";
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
            var flagvalue = false;
            var tempSetName = null

            function initProcessDataSet() {
                if (BMR_UNIT_NUMBER != null && BMR_UNIT_NUMBER != "") {
                    var viewData = {};
                    viewData.EntityName = "YCRAttribute";
                    viewData.Condition = [{
                        ColumnName: "ProcessStep",
                        Value: SHOPFLOOR_OPERATION_NAME
                    }, {
                        ColumnName: "YcrName",
                        Value: YCRValue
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
                                //var flagvalue= false;
                                var ycrviewData = {};
                                ycrviewData.BatchNumber = BMR_UNIT_NUMBER;
                                ycrviewData.YCRName = YCRValue;
                                ycrviewData.OperationName = SHOPFLOOR_OPERATION_NAME;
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
                                        tempSetName = YCRSetArray[0].Items[0].YCRSet;
                                        console.log("sample", datavalue);
                                        for (var rootIndex = 0; rootIndex < YCRSetArray.length; rootIndex++) {
                                            flagvalue = false;
                                            var pdsItemLayout = new sap.ui.commons.layout.MatrixLayout({
                                                width: '740px',
                                                columns: 4,
                                                widths: ['260px', '160px', '160px', '160px']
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
                                                console.log("setName", setName);
                                                console.log("rootIndex", rootIndex);
                                                console.log("rootIndex", modifiedPDS[index].AttributeName);
                                                if (modifiedPDS[index].AttributeName != undefined && modifiedPDS[index].AttributeName != "") {
                                                    var label = new sap.ui.commons.Label().setText(modifiedPDS[index].AttributeName);
                                                    var formulaLable = new sap.ui.commons.Label().setText(modifiedPDS[index].Formula);
                                                    var textTF = null;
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
                                                    for (var k = 0; k < datavalue.length; k++) {
                                                        if (modifiedPDS[index].AttributeName == datavalue[k].Key && setName == datavalue[k].SetName) {
                                                            textTF.setValue(datavalue[k].Value);
                                                            if (tempSetName == setName && datavalue[k].Value != null && datavalue[k].Value != "") {
                                                                console.log("Flag", flagvalue);
                                                                flagvalue = true;
                                                            } else tempSetName = setName;
                                                            /*if(tempSetName ==setName) 
                                                            {*/
                                                            //flagvalue =true;
                                                            /*}else{
                                                            	flagvalue =false;
                                                            	tempSetName = setName;
                                                            }*/
                                                        }
                                                    }
                                                    pdsItemLayout.createRow(lableMLC, formulaLable, textTF);
                                                }
                                            }
                                            //completePDSButton.setEnabled(false);
                                            var startPDSButton = new sap.ui.commons.Button({
                                                text: "Start " + setName,
                                                //style : sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    startProcessData(this.getText().substring(6, this.getText().length));
                                                }
                                            });
                                            var completePDSButton = new sap.ui.commons.Button({
                                                text: "Complete " + setName,
                                                //style : sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    saveProcessData(this.getText().substring(9, this.getText().length), startPDSButton, completePDSButton);
                                                }
                                            });
                                            //startPDSButton.setEnabled(false);
                                            console.log("flag", flagvalue);
                                            if (flagvalue == true) {
                                                startPDSButton.setEnabled(false);
                                                completePDSButton.setEnabled(false);
                                            } else {
                                                startPDSButton.setEnabled(true);
                                                completePDSButton.setEnabled(true);
                                            }
                                            console.log("t", flagvalue);
                                            var eSignPDSButton = new sap.ui.commons.Button({
                                                text: "E Sign " + setName,
                                                style: sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    ESignProcessData(this.getText().substring(7, this.getText().length));
                                                }
                                            });
                                            var checkPDSButton = new sap.ui.commons.Button({
                                                text: "Check " + setName,
                                                style: sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    checkProcessData(this.getText().substring(6, this.getText().length));
                                                }
                                            });
                                            var serverResponseTV1 = sap.ui.getCore().byId("TV1" + setName);
                                            if (serverResponseTV1 == undefined) serverResponseTV1 = new sap.ui.commons.TextView("TV1" + setName, {
                                                design: sap.ui.commons.TextViewDesign.H5
                                            });
                                            serverResponseTV1.setText("");
                                            var serverResponseTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                                            serverResponseTVMLC.setColSpan(7);
                                            serverResponseTVMLC.addContent(serverResponseTV1);
                                            pdsItemLayout.createRow(serverResponseTVMLC);
                                            pdsItemLayout.createRow(startPDSButton, completePDSButton, eSignPDSButton, checkPDSButton);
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
                /*
                 * else { mbox("INFO", "Batch Number Invalid","Please check
                 * the batch number"); }
                 */
            }

            function startProcessData(setNameValue) {
                var serverTV1 = sap.ui.getCore().byId("TV1" + setNameValue);
                serverTV1.setText("");
                var createJSONData = {};
                var data = {};
                data.SetName = setNameValue;
                data.BatchNumber = BMR_UNIT_NUMBER;
                data.Shift = SHOPFLOOR_SHIFT;
                data.Equipment = SHOPFLOOR_EQUIPMENT_NAME;
                data.ProcessStep = SHOPFLOOR_OPERATION_NAME;
                data.CreatedBy = sessionUserId;
                data.YcrName = YCRValue;
                createJSONData.JSONEntityData = data;
                createJSONData.KeyData = {
                    SetName: setNameValue,
                    UnitNumber: BMR_UNIT_NUMBER,
                    ProcessStep: SHOPFLOOR_OPERATION_NAME,
                    YcrName: YCRValue,
                    Shift: SHOPFLOOR_SHIFT
                };
                createJSONData.Action = "Start";
                createJSONData.schemaName = schemaPackName;
                createJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateYCR.xsjs",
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
                        serverTV1.setText(response);
                    }
                });
            }

            function checkProcessData(setNameValue) {
                setNameCommon = setNameValue;
                commonActionName = "CheckedBy";
                if (!rememberCheckBox.getChecked()) {
                    eSignUserTF.setValue("");
                    eSignPasswordTF.setValue("");
                }
                eSignResponseTV1.setText("");
                eSigDialog.open();
            }

            function ESignProcessData(setNameValue) {
                setNameCommon = setNameValue;
                commonActionName = "CreatedBy";
                if (!rememberCheckBox.getChecked()) {
                    eSignUserTF.setValue("");
                    eSignPasswordTF.setValue("");
                }
                eSignResponseTV1.setText("");
                eSigDialog.open();
            }

            function saveProcessData(setNameValue, startPDSButton, completePDSButton) {
                var d = setNameValue.trim();
                console.log(setNameValue, dataMap);
                var pdsItemsDataArray = [];
                var pdsItemsData = {
                    Key: "HeaderText",
                    Value: YCRSetArray[dataMap[d]].HeaderObject
                };
                pdsItemsDataArray[pdsItemsDataArray.length] = pdsItemsData;
                var pdsData = YCRSetArray[dataMap[d]].Items;
                var saveFlag = true;
                if (pdsData !== undefined) {
                    var serverTV1 = sap.ui.getCore().byId("TV1" + setNameValue);
                    serverTV1.setText("");
                    for (var index = 0; index < pdsData.length; index++) {
                        var cureentDCSObj = pdsData[index];
                        // alert(str.replace(/[^a-zA-Z0-9 ]/g, ""));
                        var attributeNameId = pdsData[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0, 100);
                        var attributeName = cureentDCSObj.AttributeName;
                        attributeNameId = attributeNameId + pdsData[index].YCRSet + "i" + "YCR";
                        var attributeType = cureentDCSObj.AttributeType;
                        if (attributeName != null && attributeName != "") {
                            var textTF = sap.ui.getCore().byId(attributeNameId);
                            ItemValue = textTF.getValue();
                            console.log("ItemValue", ItemValue);
                            console.log("attributeType", attributeType);
                            if (ItemValue != '') {
                                if (ItemValue != null && ItemValue != "") {
                                    switch (attributeType) {
                                        case "String":
                                            if (ItemValue.length <= cureentDCSObj.Length) {
                                                pdsItemsData = {
                                                    Key: attributeName,
                                                    Value: ItemValue
                                                };
                                            } else {
                                                textTF.setValueState(sap.ui.core.ValueState.Error);
                                                serverTV1.setText(cureentDCSObj.Length + " characters only allowed for " + attributeName);
                                                saveFlag = false;
                                            }
                                            break;
                                        case "Integer":
                                            //	if (ItemValue.match(ValidationRegex.ATA_202_NUMERIC)) {
                                            var currentValue = parseFloat(ItemValue);
                                            var lowVal = cureentDCSObj.LowerLimit;
                                            var upVal = cureentDCSObj.UpperLimit;
                                            if (currentValue < lowVal || currentValue > upVal) {
                                                checkAndCreateNCRLog("PDS", attributeName, currentValue, lowVal, upVal);
                                            }
                                            pdsItemsData = {
                                                Key: attributeName,
                                                Value: ItemValue
                                            };
                                            textTF.setValueState(sap.ui.core.ValueState.OK);
                                            break;
                                        case "DecimalFloat":
                                            //if (ItemValue.match(ValidationRegex.ATA_205_FLOAT)) {
                                            var currentValue = parseFloat(ItemValue);
                                            var lowVal = cureentDCSObj.LowerLimit;
                                            var upVal = cureentDCSObj.UpperLimit;
                                            if (currentValue < lowVal || currentValue > upVal) {
                                                checkAndCreateNCRLog("PDS", attributeName, currentValue, lowVal, upVal);
                                            }
                                            pdsItemsData = {
                                                Key: attributeName,
                                                Value: ItemValue
                                            };
                                            textTF.setValueState(sap.ui.core.ValueState.OK);
                                            break;
                                        default:
                                            console.log("Problem in the dataType= " + attributeType + " and its name = " + attributeName);
                                    }
                                }
                            } else {
                                textTF.setValueState(sap.ui.core.ValueState.Error);
                                saveFlag = false;
                                serverTV1.setText("Please Correct input Fields");
                            }
                        }
                        pdsItemsDataArray[pdsItemsDataArray.length] = pdsItemsData;
                    }
                    if (saveFlag) {
                        var createJSONData = {};
                        var data = {};
                        data.SetName = setNameValue;
                        data.BatchNumber = BMR_UNIT_NUMBER;
                        data.ProcessStep = SHOPFLOOR_OPERATION_NAME;
                        data.CreatedBy = sessionUserId;
                        data.YcrName = YCRValue;
                        createJSONData.PDSdata = pdsItemsDataArray;
                        createJSONData.JSONEntityData = data;
                        createJSONData.KeyData = {
                            SetName: setNameValue,
                            UnitNumber: BMR_UNIT_NUMBER,
                            ProcessStep: SHOPFLOOR_OPERATION_NAME,
                            YcrName: YCRValue,
                            Shift: SHOPFLOOR_SHIFT
                        };
                        createJSONData.schemaName = schemaPackName;
                        createJSONData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateYCR.xsjs",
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
                                serverTV1.setText(response);
                                //startPDSButton.setEnabled(false);
                                //completePDSButton.setEnabled(false);
                            }
                        });
                    }
                }
            }
            var eSignResponseTV1 = new sap.ui.commons.TextView();
            var eSigDialog = new sap.ui.commons.Dialog();
            eSigDialog.setKeepInWindow(true);
            eSigDialog.setWidth("500px");
            eSigDialog.setHeight("200px");
            eSigDialog.addButton(buttonClose);

            function closeDialog(oControlEvent) {
                oControlEvent.getSource().getParent().close();
            }
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            eSigDialog.setDefaultButton(buttonClose);
            var eSignUserLabel = new sap.ui.commons.Label({
                text: "User ID :",
                labelFor: "eSignUserTF"
            });
            eSignUserTF = new sap.ui.commons.TextField();
            var eSignPasswordLabel = new sap.ui.commons.Label({
                text: "Password :",
                labelFor: "eSignPasswordTF"
            });
            var eSignPasswordTF = new sap.ui.commons.PasswordField({
                change: function() {
                    eSignButton.focus();
                }
            });
            var eSignButton = new sap.ui.commons.Button({
                style: sap.ui.commons.ButtonStyle.Accept,
                text: "Sign In"
            });
            // creating layout for dialog box.
            var rememberCheckBox = new sap.ui.commons.CheckBox({
                checked: false,
                text: "Remember Me"
            });
            // creating layout for dialog box.
            var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '470px',
                columns: 3,
                widths: ['150px', '160px', '160px']
            });
            eSigDialog.addContent(eSigDialogLayout);
            eSigDialogLayout.removeAllRows();
            eSigDialog.setTitle("Electronic Signature Required");
            eSigDialog.setModal(true);
            eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
            eSigDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
            eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton, rememberCheckBox);
            var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
            eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV1));
            eSignButton.attachPress(function() {
                var eSignData = {};
                var userid = eSignUserTF.getValue();
                //var userid = eSignUserTF.getValue();//eSignUserTF.getValue();
                console.log("userid" + userid);
                var password = eSignPasswordTF.getValue();
                if (userid == '') {
                    alert("user" + userid);
                    eSignResponseTV1.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
                } else {
                    if (password == '') {
                        eSignResponseTV1.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
                    } else {
                        eSignData.UserId = userid;
                        eSignData.Password = password;
                        eSignData.ESign = true;
                        eSignData.schemaName = schemaPackName;
                        eSignData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/login/loginService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(eSignData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(response) {
                                console.log("Result==>", response);
                                console.log("Esign Respose: ", response);
                                eSignResponseTV1.setText("Esign Respose: " + response);
                                var serverTV1 = sap.ui.getCore().byId("TV1" + setNameCommon);
                                serverTV1.setText("");
                                if (typeof response === "undefined") {
                                    eSignResponseTV1.setText("Soming went wrong...Check with Administrator");
                                    console.log("Soming went wrong...Check with Administrator");
                                } else {
                                    if (response === "loginSuccess") {
                                        eSignResponseTV1.setText("Esign Respose1: " + response);
                                        var createJSONData = {};
                                        var data = {};
                                        data.CheckedBy = eSignData.UserId;
                                        createJSONData.Action = "CheckedBy";
                                        createJSONData.JSONEntityData = data;
                                        createJSONData.KeyData = {
                                            SetName: setNameCommon,
                                            UnitNumber: BMR_UNIT_NUMBER,
                                            ProcessStep: SHOPFLOOR_OPERATION_NAME,
                                            YcrName: YCRValue,
                                            Shift: SHOPFLOOR_SHIFT
                                        };
                                        createJSONData.schemaName = schemaPackName;
                                        createJSONData.cdsName = cdsName;
                                        $.ajax({
                                            type: "POST",
                                            url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateYCR.xsjs",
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
                                                serverTV1.setText(response);
                                            }
                                        });
                                        eSigDialog.close();
                                    } else {
                                        eSignResponseTV1.setText("Esign Respose: " + response);
                                    }
                                }
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                eSignResponseTV1.setText("Esign Respose: " + response);
                            },
                        });
                    }
                }
            });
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