/*ValidationRegex = {
    ATA_201_ALPHA_NUMERIC: /^[a-z0-9._ ]*$/i,
    ATA_202_NUMERIC: /^[0-9 ]*$/,
    ATA_203_ALPHABETS: /^[a-z ]*$/i,
    ATA_204_EMAIL: /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
    ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
    ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION: /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
    ATA_207_PLUS_SYMBOL_WITH_NUMBER: /^\+?[0-9 ]*$/,
};*/
sap.ui.jsview("com.atachi.base.shopfloor.Data_Collection", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Data_Collection";
    },
    createContent: function(oController) {
        console.log('Screen: com.atachi.base.shopfloor.Data_Collection');
        var dcsName = null;
        var flag = true;
        var comments = null;
        var submitButton = null;
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '3070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var commentLabel = new sap.ui.commons.Label({ text: "You Exceed Limits write Comments:" });
        var commentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '250px'
        });
        var unitNumberTF = null;
        var orderNumberTV = null;
        var rderItemNumberTV = null;
        var plannedCompletionDateTV = null;
        if (unitNumberTF === undefined) console.log('unitNumberTF is null');
        unitNumberTF = new sap.ui.commons.TextField();
        var unitNumberTFLabel = new sap.ui.commons.Label({
            text: "Unit Number :",
            required : true
        });
        var serialNumberValue = 0;
        var ItemValue = '';
        var textTF = null;
        // this function is use to search DCS results with respect of unit.
        var spDCSModel = new sap.ui.model.json.JSONModel();
        var searchDCSButton = new sap.ui.commons.Button({
            text: "Search DCS",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
            	dcDataTable.unbindColumns();
                var viewData = {};
                viewData.EntityName = "RuntimeUnitStatus";
                viewData.Condition = [{
                    ColumnName: "Status",
                    Value: [ 
                        "UNIT_STARTED",
                    ],
                    ConType: "or"
                }];
                viewData.Match = {
                    CurrentOperationName: SHOPFLOOR_OPERATION_NAME,
                    UnitKey: {
                        UnitNumber: unitNumberTF.getValue()
                    }
                };
                viewData.OrderBy = [{
                    ColumnName: "UnitKey.UnitKey",
                    Desc: false
                }];
                viewData.Projection = UNIT_STATUS_PROJECTION;
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        if (data != null && data.length > 0) {
                            loadEquipment();
                            console.log("Data going to bind in TVs", data[0]);
                            spDCSModel.setData(data[0]);
                            sap.ui.getCore().setModel(spDCSModel, "SP_DCSModel");
                            orderNumberTV.bindProperty("text", "SP_DCSModel>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
                            plannedCompletionDateTV.setText(data[0].UnitKey.OrderItemObj.OrderKey.PlannedCompletionDate.split("T")[0]);
                            rderItemNumberTV.bindProperty("text", "SP_DCSModel>/UnitKey/OrderItemObj/OrderItemNumber");
                            SHOPFLOOR_DCS_UNIT_KEY = data[0].UnitKey.UnitKey;
                            dcsComboBox.removeAllItems();
                            var viewData = {};
                            viewData.EntityName = "ConfigurationValues";
                            viewData.Condition = [{
                                ColumnName: "ConfigurationName",
                                Value: configNameGlobal
                            }, {
                                ColumnName: "EntityName",
                                Value: SHOPFLOOR_OPERATION_NAME
                            }];
                            viewData.Projection = {
                                AttributeValues: true,
                                ConfigurationAttribute: {
                                    AttributeType: true
                                }
                            };
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(viewData),
                                dataType: "json",
                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                success: function(datavalue) {
                                    var results = datavalue;
                                    if (results != null && results.length > 0) {
                                        console.log("DataCollectionSet R", datavalue);
                                        for (var index = 0; index < results.length; index++) {
                                            console.log("DataCollectionSet", results[index].ConfigurationAttribute.AttributeType);
                                            switch (results[index].ConfigurationAttribute.AttributeType) {
                                                case 'DataCollectionSet':
                                                    var configDCSString = results[index].AttributeValues;
                                                    var configDCSStringArray = configDCSString.split(";");
                                                    console.log("configDCSStringArray..", configDCSStringArray);
                                                    dcsComboBox.addItem(new sap.ui.core.ListItem({
                                                        text: "Please Select"
                                                    }));
                                                    for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
                                                        if (configDCSStringArray[indexDCS] != "") dcsComboBox.addItem(new sap.ui.core.ListItem({
                                                            text: configDCSStringArray[indexDCS]
                                                        }));
                                                        console.log("Results->", dcsComboBox);
                                                    }
                                                    try {
                                                        dcsComboBox.fireChange();
                                                    } catch (exception) {
                                                        console.log("Ignore this Message=" + exception.message);
                                                    }
                                                    break;
                                                default:
                                                    console.log(results[index].AttributeType + "=" + results[index].AttributeValues);
                                            }
                                        }
                                    }
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                                    else serverResponse.setText("Invalid Service Name");
                                }
                            });
                        } else {
                            serverResponse.setText("Empty/Invalid UnitNumber not allowed!");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    }
                });
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                else serverResponse.setText("Invalid Service Name");
            }
        });
        var orderNumberTV = new sap.ui.commons.TextView();
        var orderNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Number :"
        });
        var plannedCompletionDateTV = new sap.ui.commons.TextView();
        var plannedCompletionDateTVLabel = new sap.ui.commons.Label({
            text: "Planned Completion Date :"
        });
        var rderItemNumberTV = new sap.ui.commons.TextView();
        var rderItemNumberTVLabel = new sap.ui.commons.Label({
            text: "Order Item Number :"
        });
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // creating DCS table.
        var dcDataTable = sap.ui.getCore().byId("dcDataTable");
        if (dcDataTable === undefined) dcDataTable = new sap.ui.table.DataTable("dcDataTable", {
            width: '1070px',
            visibleRowCount: 25,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var runtimeDCS = null;
        var dcsName = '';
        var dcsModel = new sap.ui.model.json.JSONModel();
        var dateAttributes = [];
        var shopFloorTabStrip = new sap.ui.commons.TabStrip();
        shopFloorTabStrip.setWidth("1060px");
        shopFloorTabStrip.setHeight("300px");
        shopFloorTabStrip.attachClose(function(oEvent) {
            var oTabStrip = oEvent.oSource;
            oTabStrip.closeTab(oEvent.getParameter("index"));
        });
        // this view is use to Load Equipment combo if equipment is configured in configuration.
        var viewData = {};
        viewData.EntityName = "ConfigurationValues";
        viewData.Condition = [{ ColumnName: "ConfigurationAttribute.AttributeName", Value: "Associate_Equipment" }, { ColumnName: "EntityName", Value: SHOPFLOOR_OPERATION_NAME }];
        viewData.Projection = { AttributeValues: true };
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData),
            dataType: "json",
            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
            success: function(data) {
                var result = data[0].AttributeValues;
                console.log("data", data);
                console.log("result", result);
                if (result == "true") {
                    console.log("hiiii");
                    equipmentComboBoxLabel.setVisible(true);
                    equipmentComboBox.setVisible(true);
                } else {
                    equipmentComboBoxLabel.setVisible(false);
                    equipmentComboBox.setVisible(false);
                    flag = false;
                    console.log("equipValue--", equipmentComboBox.getValue());
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                else serverResponse.setText("Invalid Service Name");
            },
        });
        // this function is use to load DCS attribute into DCS table.
        function initializeGrid() {
            if (SHOPFLOOR_DCS_UNIT_KEY != null) {
                var dcsName = dcsComboBox.getValue();
                var eqpName = equipmentComboBox.getValue();
                var viewData = {};
                viewData.EntityName = "DataCollectionSetAttribute";
                viewData.Condition = [{
                    ColumnName: "DcsName",
                    Value: dcsName
                }];
                viewData.Projection = {
                    AttributeName: true,
                    AttributeType: true,
                    Length: true,
                    Precision: true,
                    LowerLimit: true,
                    UpperLimit: true,
                    DefaultValue: true
                };
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        var dcsCols = data;
                        if (data != null && data.length > 0) {
                            var firstColumn = [{
                                "AttributeName": "SerialNumber",
                                "ModifiedAttributeName": "SerialNumber"
                            }];
                            for (var index = 0; dcsCols.length > index; index++) {
                                var currentRow = dcsCols[index];
                                if (currentRow.AttributeName != null && currentRow.LowerLimit != null && currentRow.UpperLimit != null) {
                                    if (currentRow.AttributeType == "DecimalFloat") {
                                        dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + roundUsing(Math.floor, currentRow.LowerLimit, 3) + " - " + roundUsing(Math.floor, currentRow.UpperLimit, 3) + "," + "Def:" + currentRow.DefaultValue + "]";
                                        firstColumn.push(dcsCols[index]);
                                    } else {
                                        dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + currentRow.LowerLimit + " - " + currentRow.UpperLimit + "," + "Def:" + currentRow.DefaultValue + "]";
                                        firstColumn.push(dcsCols[index]);
                                    }
                                } else if (currentRow.AttributeName != null) {
                                    dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + "Def:" + currentRow.DefaultValue + "]";
                                    firstColumn.push(dcsCols[index]);
                                }
                                if (currentRow.AttributeType != null && currentRow.AttributeType == "LocalDate") {
                                    dateAttributes[dateAttributes.length] = currentRow.AttributeName;
                                }
                            }
                            dcsCols = firstColumn;
                            runtimeDCS = dcsCols;
                            console.log("dcsCols", dcsCols);
                            var viewData = {};
                            viewData.EntityName = dcsName;
                            viewData.Cmd = "GETDCS";
                            viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
                            if (flag) {
                                viewData.EquipmentName = eqpName;
                            } else {
                                viewData.EquipmentName = "";
                            }
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(viewData),
                                dataType: "json",
                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                success: function(data) {
                                    console.log("dcsVals" + JSON.stringify(data) + data.length);
                                    for (var i = 0; i < data.length; i++) {
                                        for (key in data[i]) {
                                            var textValue = data[i][key];
                                            if (typeof textValue !== "object" && typeof textValue === "string" && textValue.indexOf("/Date(") > -1) {
                                                var startIndex = textValue.indexOf("(");
                                                var endIndex = textValue.indexOf(")");
                                                var tempValue = textValue.substring(startIndex + 1, endIndex);
                                                var tempDate = new Date(parseInt(tempValue));
                                                data[i][key] = tempDate.toDateString();
                                            }
                                        }
                                    }
                                    dcsModel.setData({
                                        dcsCols: dcsCols,
                                        dcsRows: data
                                    });
                                    dcDataTable.setModel(dcsModel);
                                    if (dcsCols.length > 7) dcDataTable.setWidth((dcsCols.length * 100) + "px");
                                    else dcDataTable.setWidth((7 * 100) + "px");
                                    dcDataTable.bindAggregation("columns", "/dcsCols", function(sId, oContext) {
                                        var textTF = new sap.ui.commons.TextField();
                                        textTF.setEditable(false);
                                        return new sap.ui.table.Column(sId, {
                                            label: "{ModifiedAttributeName}",
                                            template: textTF.bindValue(oContext.getProperty("AttributeName")),
                                        });
                                    });
                                    dcDataTable.bindRows("/dcsRows");
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    serverResponse.setText("Table not created in Designer Dcs");
                                    dcDataTable.unbindColumns();
                                },
                            });
                        } else {
                            console.log("empty table");
                            dcDataTable.unbindColumns();
                            serverResponse.setText("Table not created in Designer Dcs");
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                        else serverResponse.setText("Invalid Service Name");
                    }
                });
            } else {
                console.log("Data not found!!!");
            }
        }
        // this function is use to convert Decimal float into two digit decimal limit. 
        function roundUsing(func, number, prec) {
            var tempnumber = number * Math.pow(10, prec);
            tempnumber = func(tempnumber);
            return tempnumber / Math.pow(10, prec);
        }
        // this button is use to add runtime DCS attribute value.
        var addDCSButton = new sap.ui.commons.Button({
            text: "Add",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var dcsName = dcsComboBox.getValue();
                if (dcsName != "" && dcsName != "Please Select") {
                    saveDCSResponseTV.setText("");
                    dcsItemLayout.removeAllRows();
                    console.log("runtimeDCS11", runtimeDCS);
                    if (runtimeDCS != null) {
                        for (var index = 0; index < runtimeDCS.length; index++) {
                            if (runtimeDCS[index].AttributeName != null && runtimeDCS[index].AttributeName != "" && runtimeDCS[index].AttributeName != "SerialNumber") {
                                var label = new sap.ui.commons.Label().setText(runtimeDCS[index].ModifiedAttributeName);
                                var attrNameString = runtimeDCS[index].AttributeName.replace(/\s+/g, '').replace('/', 'or').replace('\\', 'or').replace('(', '_').replace(')', '_').replace('"', '_').replace('.', '_');
                                var textTF = sap.ui.getCore().byId(attrNameString);
                                if (textTF == undefined || textTF == null) {
                                    if (runtimeDCS[index].AttributeType == "LocalDate") {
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
                                        textTF = new sap.ui.commons.TextField(attrNameString);
                                        console.log('attrNameString 4', attrNameString);
                                    }
                                } else {
                                    textTF.destroy();
                                    if (runtimeDCS[index].AttributeType == "LocalDate") {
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
                                        textTF = new sap.ui.commons.TextField(attrNameString);
                                    }
                                }
                                dcsItemLayout.createRow(label, textTF);
                                console.log("New row created with ", attrNameString);
                            }
                        }
                        var labelAxis = new sap.ui.commons.Label().setText("Axis:");
                        var textAxisTF = new sap.ui.commons.DropdownBox();
                        textAxisTF.removeAllItems();
                        for (var ind = 0; ind < AXIS.length; ind++) {
                            textAxisTF.addItem(new sap.ui.core.ListItem({
                                text: AXIS[ind]
                            }));
                        }
                        dcsItemLayout.createRow(labelAxis, textAxisTF);
                        // this button is use to save runtime dcs attribute data.
                        var saveDCSDataButton = new sap.ui.commons.Button({
                            text: "Save",
                            style: sap.ui.commons.ButtonStyle.Accept,
                            press: function() {
                                var saveFlag = true;
                                console.log("runtimeDCS", runtimeDCS);
                                try {
                                    if (runtimeDCS != null) {
                                        var dcsData = {};
                                        var dcsdeviationdata = [];
                                        var dcsdeviationvalue = [];
                                        var dcsArraytest = [];
                                        var dcsdeviationjson = {};
                                        for (var index = 0; index < runtimeDCS.length; index++) {
                                            console.log("index DCS=" + index);
                                            var cureentDCSObj = runtimeDCS[index];
                                            var attributeNameId = cureentDCSObj.AttributeName.replace(/\s+/g, '');
                                            var attributeName = cureentDCSObj.AttributeName;
                                            var attrNameString = runtimeDCS[index].AttributeName.replace(/\s+/g, '').replace('/', 'or').replace('\\', 'or').replace('(', '_').replace(')', '_').replace('"', '_').replace('.', '_');
                                            var attributeType = cureentDCSObj.AttributeType;
                                            if (attributeName != null && attributeName != "" && attributeName != "SerialNumber") {
                                                attributeName = attributeName.trim();
                                                var textTF = sap.ui.getCore().byId(attrNameString);
                                                ItemValue = textTF.getValue();
                                                if (ItemValue != '') {
                                                    if (ItemValue != null && ItemValue != "") {
                                                        switch (attributeType) {
                                                            case "String":
                                                                if (ItemValue.length <= cureentDCSObj.Length) {
                                                                    dcsData[attributeName] = ItemValue;
                                                                } else {
                                                                    textTF.setValueState(sap.ui.core.ValueState.Error);
                                                                    saveDCSResponseTV.setText(cureentDCSObj.Length + " characters only allowed for " + attributeName);
                                                                    saveFlag = false;
                                                                }
                                                                break;
                                                            case "Integer":
                                                                var currentValue = parseInt(ItemValue);
                                                                var lowVal = cureentDCSObj.LowerLimit;
                                                                var upVal = cureentDCSObj.UpperLimit;
                                                                dcsData[attributeName] = parseInt(ItemValue);
                                                                if (currentValue >= lowVal && currentValue <= upVal) {
                                                                    textTF.setValueState(sap.ui.core.ValueState.OK);
                                                                }else if(currentValue == "" || currentValue == null) {
                                                                	alert("");
                                                                }
                                                                
                                                                else {
                                                                    textTF.setEditable(false);
                                                                    saveDCSDataButton.setEnabled(false);
                                                                    dcsdeviationjson.lowVal = cureentDCSObj.LowerLimit;
                                                                    dcsdeviationjson.upVal = cureentDCSObj.LowerLimit;
                                                                    dcsArraytest.concat(dcsdeviationjson);
                                                                    dcsdeviationdata[dcsdeviationdata.length] = cureentDCSObj;
                                                                    dcsdeviationvalue[dcsdeviationvalue.length] = currentValue;
                                                                }
                                                                break;
                                                            case "Boolean":
                                                                dcsData[attributeName] = ItemValue;
                                                                break;
                                                            case "DecimalFloat":
                                                                console.log("case float");
                                                                var currentValue = parseFloat(ItemValue);
                                                                var lowVal = cureentDCSObj.LowerLimit;
                                                                var upVal = cureentDCSObj.UpperLimit;
                                                                dcsData[attributeName] = parseFloat(ItemValue);
                                                                if (currentValue >= cureentDCSObj.LowerLimit && currentValue <= cureentDCSObj.UpperLimit) {
                                                                    textTF.setValueState(sap.ui.core.ValueState.OK);
                                                                } else {
                                                                    textTF.setEditable(false);
                                                                    saveDCSDataButton.setEnabled(false);
                                                                    dcsdeviationjson.lowVal = cureentDCSObj.LowerLimit;
                                                                    dcsdeviationjson.upVal = cureentDCSObj.LowerLimit;
                                                                    dcsArraytest.concat(dcsdeviationjson);
                                                                    dcsdeviationdata[dcsdeviationdata.length] = cureentDCSObj;
                                                                    dcsdeviationvalue[dcsdeviationvalue.length] = currentValue;
                                                                }
                                                                break;
                                                            case "LocalDate":
                                                                dcsData[attributeName] = new Date(ItemValue);
                                                                break;
                                                            default:
                                                                console.log("Problem in the dataType= " + attributeType + " and its name = " + attributeName);
                                                        }
                                                    }
                                                } else {
                                                    saveDCSResponseTV.setText("Please Correct input Fields");
                                                }
                                            }
                                        }
                                        console.log('dcsDeviationdataitemvalue:', dcsArraytest);
                                        console.log('saveDCSDataButtonState:', saveDCSDataButton.getEnabled());
                                        if (!saveDCSDataButton.getEnabled()) {
                                            console.log("Ok", dcsName + "," + attributeName + "," + currentValue + "," + lowVal + "," + lowVal + "," + SHOPFLOOR_OPERATION_NAME);
                                            saveFlag = false;
                                            dcsItemLayout.createRow(commentLabel, commentArea);
                                            console.log("comments--", comments);
                                            submitButton = new sap.ui.commons.Button({
                                                text: "Submit",
                                                style: sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    comments = commentArea.getValue().trim();
                                                    for (dev = 0; dev < dcsdeviationdata.length; dev++) {
                                                        attributeName = dcsdeviationdata[dev].AttributeName;
                                                        currentValue = dcsdeviationvalue[dev];
                                                        lowVal = dcsdeviationdata[dev].LowerLimit;
                                                        upVal = dcsdeviationdata[dev].UpperLimit;
                                                        checkAndCreateDeviation("DCS", dcsName, attributeName, currentValue, lowVal, upVal, comments, SHOPFLOOR_OPERATION_NAME, sessionUserId);
                                                        dcsData["Axis"] = textAxisTF.getValue();
                                                        console.log("dcsData--", dcsData);
                                                        console.log("ItemValue??", ItemValue);
                                                        if (ItemValue != '' && ItemValue.charAt("0") != "") {
                                                            dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
                                                            console.log("Sample data", dcsData);
                                                            var viewData = {};
                                                            viewData.EntityName = dcsName;
                                                            viewData.Cmd = "ADD";
                                                            viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
                                                            viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
                                                            viewData.JSONData = dcsData;
                                                            viewData.schemaName = schemaPackName;
                                                            viewData.cdsName = cdsName;
                                                            $.ajax({
                                                                type: "POST",
                                                                url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                                                                contentType: "application/json",
                                                                data: JSON.stringify(viewData),
                                                                dataType: "json",
                                                                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                                                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                                                success: function(data) {
                                                                    console.log("result..", data);
                                                                    initializeGrid(dcsName);
                                                                    dcsDialog.close();
                                                                }
                                                            });
                                                        } 
                                                    }
                                                    commentArea.setValue("");
                                                }
                                            });
                                            dcsItemLayout.createRow(submitButton);
                                            dcsItemLayout.createRow(saveDCSResponseTV);
                                        }
                                        if (saveFlag) {
                                            dcsData["Axis"] = textAxisTF.getValue();
                                            console.log("dcsData--------->>>", dcsData);
                                            console.log("ItemValue??", ItemValue);
                                            if (ItemValue != '' && ItemValue.charAt("0") != "") {
                                                dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
                                                console.log("Sample data", dcsData);
                                                var viewData = {};
                                                viewData.EntityName = dcsName;
                                                viewData.Cmd = "ADD";
                                                viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
                                                viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
                                                if (flag) {
                                                    viewData.EquipmentName = equipmentComboBox.getValue();
                                                } else {
                                                    viewData.EquipmentName = "";
                                                }
                                                viewData.JSONData = dcsData;
                                                console.log("*************************------->>>>>>" + viewData.JSONData);
                                                viewData.schemaName = schemaPackName;
                                                viewData.cdsName = cdsName;
                                                $.ajax({
                                                    type: "POST",
                                                    url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                                                    contentType: "application/json",
                                                    data: JSON.stringify(viewData),
                                                    dataType: "json",
                                                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                                                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                                                    success: function(data) {
                                                        console.log("result..", JSON.stringify(data));
                                                        saveDCSResponseTV.setText(data);
                                                        initializeGrid();
                                                        dcsDialog.close();
                                                    }
                                                });
                                            } else {
                                                saveDCSResponseTV.setText("Please Correct input Fields");
                                            }
                                        }
                                    }
                                } catch (exception) {
                                    saveDCSResponseTV.setText("Error:" + exception.message);
                                }
                            }
                        });
                        dcsItemLayout.createRow(saveDCSDataButton);
                        var dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                        dcsMLC.setColSpan(3);
                        dcsMLC.addContent(saveDCSResponseTV);
                        dcsItemLayout.createRow(dcsMLC);
                    }
                    dcsDialog.open();
                } else {
                	dcsComboBox.setValueState(sap.ui.core.ValueState.Error);
                    serverResponse.setText("Please Select DCS Or Valid Unit Number");
                    
                }
            }
        });
        // creating button for close dialog box.
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        // this function is to close event for dialog box.
        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var dcsDialog = new sap.ui.commons.Dialog();
        dcsDialog.setKeepInWindow(true);
        dcsDialog.setTitle("Insert DCS Items");
        dcsDialog.setWidth("690px");
        dcsDialog.setHeight("350px");
        dcsDialog.setModal(true);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        dcsDialog.addButton(buttonClose);
        dcsDialog.setDefaultButton(buttonClose);
        // creating layout for DCS attribute.
        var saveDCSResponseTV = new sap.ui.commons.TextView();
        var dcsItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '1070px',
            columns: 3,
            widths: ['160px', '140px', '100px']
        });
        dcsDialog.addContent(dcsItemLayout);
        dcsDialog.addContent(saveDCSResponseTV);
        // this function is use to remove dcs attribute value. 
        var removeDCSButton = new sap.ui.commons.Button({
            text: "Remove",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (serialNumberValue != "" && serialNumberValue != null) {
                    serverResponse.setText("");
                    var viewData = {};
                    viewData.EntityName = dcsName;
                    viewData.SerialNumber = serialNumberValue;
                    viewData.Cmd = "REMOVE";
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(data) {
                            console.log("Deleted value..", data);
                            initializeGrid();
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        },
                    });
                } else {
                    serverResponse.setText("Select DCS Attribute Serial Number.");
                }
            }
        });
        var file = null;
        var csvReaderbutton = new sap.ui.commons.Button({
            text: "Load CSV/XML File",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: fileDialog
        });
        importLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '600px',
            columns: 5,
            widths: ['100px', '100px', '100px', '90px', '90px']
        });
        buttonImport = new sap.ui.commons.Button({
            text: "Import Objects",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: processTextFile
        });
        var pageHTML = null;

        function fileDialog() {
            var unit = unitNumberTF.getValue();
            var dcs = dcsComboBox.getValue();
            if (unit != '' && dcs != '') {
                saveDCSResponseTV.setText("");
                console.log("hiii...");
                pageHTML = new sap.ui.core.HTML({
                    content: '<head>' + '<title></title>' + '<meta charset="utf-8" />' + '<script type="text/javascript">' + '</script>' + '<input type="file" id="fileUpload" />' +
                        '<hr />' + '<div id="dvCSV">' + ' </div>' + '</body>'
                });
                importDialog = new sap.ui.commons.Dialog();
                importDialog.setKeepInWindow(true);
                importDialog.setTitle("Read Data");
                importDialog.setWidth("700px");
                importDialog.setHeight("300px");
                importDialog.setAutoClose(false);
                importDialog.setModal(true);
                var buttonClose1 = new sap.ui.commons.Button({
                    text: "Close",
                    style: sap.ui.commons.ButtonStyle.Accept,
                    press: closeDialog1
                });
                importDialog.addButton(buttonClose1);
                importDialog.setDefaultButton(buttonClose1);
                importDialog.addContent(importLayout);
                importDialog.addContent(pageHTML);
                importDialog.addContent(buttonImport);
                importDialog.addContent(saveDCSResponseTV);
                importDialog.open();
            } else {
                serverResponse.setText("Please Select Unit and DCS.");
            }
        }

        function closeDialog1(oControlEvent) {
            importDialog.removeAllContent();
            importDialog.removeContent(pageHTML);
            importDialog.close();
            oControlEvent.getSource().getParent().close();
        }
        var Colflag = true;
        var fileData = null;
        var baterry = null;
        var charger = null;
        var xmlArray = [];

        function processTextFile() {
            var fileUpload = document.getElementById("fileUpload");
            var regex = /^([a-zA-Z0-9\s_\\.\-:])+(.csv|.xml)$/;
            if (regex.test(fileUpload.value.toLowerCase())) {
                var n = fileUpload.value.lastIndexOf('.');
                var fileType = fileUpload.value.substring(n + 1);
                if (fileType == "csv") {
                    console.log("inside csv file");
                    if (typeof(FileReader) != "undefined") {
                        var reader = new FileReader();
                        reader.onload = function(e) {
                            var table = document.createElement("table");
                            rows = e.target.result.split("\n");
                            fileData = e.target.result.split("\r");
                            for (var i = 0; i < rows.length; i++) {
                                var row = table.insertRow(-1);
                                cells = rows[i].split(",");
                                for (var j = 0; j < cells.length; j++) {
                                    var cell = row.insertCell(-1);
                                    cell.innerHTML = cells[j];
                                }
                            }
                            var dvCSV = document.getElementById("dvCSV");
                            dvCSV.innerHTML = "";
                            dvCSV.appendChild(table);
                            SaveCSVData();
                        }
                        reader.readAsText(fileUpload.files[0]);
                    } else {
                        alert("This browser does not support HTML5.");
                    }
                } else {
                    console.log("inside xml function");
                    var reader = new FileReader();
                    reader.onload = function(e) {
                        var textData = e.target.result;
                        console.log("textData", textData);
                        if (window.DOMParser) {
                            parser = new DOMParser();
                            var xmlDoc = parser.parseFromString(textData, "text/xml");
                            console.log("xml parser", xmlDoc);
                            var profiles = xmlDoc.getElementsByTagName("DCS");
                            console.log("profiles--", profiles);
                            console.log("profilesLength--", xmlDoc.length);
                            xmlArray = [];
                            var length = xmlDoc.getElementsByTagName(runtimeDCS[1].AttributeName).length;
                            for (var j = 0; j < length; j++) {
                                var testData = null;
                                var a = {};
                                for (var i = 1; i < runtimeDCS.length; i++) {
                                    var x = xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j];
                                    console.log("xxxxxxxxx----", x);
                                    if (x != undefined && x !== null) {
                                        Colflag = true;
                                        console.log("AttributeType--", runtimeDCS[i].AttributeType);
                                        console.log("value--", xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j].childNodes[0].nodeValue);
                                        if (runtimeDCS[i].AttributeType == "Integer") {
                                            a[runtimeDCS[i].AttributeName] = parseInt(xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j].childNodes[0].nodeValue);
                                        } else if (runtimeDCS[i].AttributeType == "DecimalFloat") {
                                            a[runtimeDCS[i].AttributeName] = parseFloat(xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j].childNodes[0].nodeValue);
                                        } else if (runtimeDCS[i].AttributeType == "Boolean") {
                                            a[runtimeDCS[i].AttributeName] = xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j].childNodes[0].nodeValue;
                                        } else {
                                            a[runtimeDCS[i].AttributeName] = xmlDoc.getElementsByTagName(runtimeDCS[i].AttributeName)[j].childNodes[0].nodeValue;
                                        }
                                    } else {
                                        Colflag = false;
                                        saveDCSResponseTV.setText("Column is not Matched with xml file element Name");
                                    }
                                }
                                xmlArray[xmlArray.length] = a;
                            }
                            console.log("array", xmlArray);
                            if (Colflag) {
                                SaveXMLData();
                            }
                        }
                    }
                    reader.readAsText(fileUpload.files[0]);
                }
            } else {
                alert("Please upload a valid CSV/XML file.");
            }
        }

        function SaveCSVData() {
            var data = fileData;
            console.log("data", data);
            console.log("datalength--", data.length);
            var dcsData = {};
            dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
            var viewData = {};
            viewData.EntityName = dcsName;
            viewData.Cmd = "ADDMULTIPLE";
            viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
            viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
            if (flag) {
                viewData.EquipmentName = equipmentComboBox.getValue();
            } else {
                viewData.EquipmentName = "";
            }
            viewData.csvData = data;
            viewData.JSONData = dcsData;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    console.log("result..", data);
                    saveDCSResponseTV.setText(data);
                    initializeGrid();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) saveDCSResponseTV.setText(JSON.stringify(response.responseText));
                    else saveDCSResponseTV.setText("Invalid Service Name");
                },
            });
        }

        function SaveXMLData() {
            var dcsData = {};
            dcsData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
            var viewData = {};
            viewData.EntityName = dcsName;
            viewData.Cmd = "ADDXML";
            viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
            viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
            if (flag) {
                viewData.EquipmentName = equipmentComboBox.getValue();
            } else {
                viewData.EquipmentName = "";
            }
            viewData.UnitKey = parseInt(SHOPFLOOR_DCS_UNIT_KEY);
            viewData.JSONData = xmlArray;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    console.log("result..", data);
                    saveDCSResponseTV.setText(data);
                    initializeGrid();
                },
                error: function(response) {
                    saveDCSResponseTV.setText("Column is not Matched with xml file element Name");
                },
            });
        }
        dataCollectionDialog = new sap.ui.commons.Dialog({
            modal: true
        });
        dataCollectionDialog.setKeepInWindow(true);
        dataCollectionDialog.setWidth("500px");
        dataCollectionDialog.setHeight("300px");
        dataCollectionDialog.setAutoClose(false);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });
        dataCollectionDialog.setDefaultButton(buttonClose);

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        // creating layout for data collection. 
        var dataCollectionLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '490px',
            columns: 3,
            widths: ['150px', '160px', '180px']
        });
        dataCollectionDialog.addContent(dataCollectionLayout);
        var cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '450px'
        });
        var cmtValueText = new sap.ui.commons.TextArea({
            tooltip: 'Overall Comments',
            width: '450px',
            height: '150px'
        });
        cmtValueText.setEnabled(false);
        var saveCmt = new sap.ui.commons.Button({
            text: "Save Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (cmtText.getValue().trim() != null && cmtText.getValue().trim() != "") createComments();
                else commentResponse.setText(" Please Enter Comments");
            }
        });
        var cancelCmt = new sap.ui.commons.Button({
            text: "Cancel Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                cmtText.setValue("");
                commentResponse.setText("");
            }
        });
        var commentResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        var commentDataCollection = new sap.ui.commons.Button({
            text: "Comments",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (unitNumberTF.getValue() != null && unitNumberTF.getValue().trim() != "") {
                    var viewData = {};
                    viewData.EntityName = "RuntimeUnitStatus";
                    viewData.Condition = [{
                        ColumnName: "Status",
                        Value: ["UNIT_QUEUED", "UNIT_STARTED", "UNIT_ON_HOLD"],
                        ConType: "or"
                    }];
                    viewData.Match = {
                        CurrentOperationName: SHOPFLOOR_OPERATION_NAME,
                        UnitKey: {
                            UnitNumber: unitNumberTF.getValue()
                        }
                    };
                    viewData.OrderBy = [{
                        ColumnName: "UnitKey.UnitKey",
                        Desc: false
                    }];
                    viewData.Projection = UNIT_STATUS_PROJECTION;
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        beforeSend: function(data) {
                            var result = data.length;
                            if (result != null && result < 0) {
                                sap.ui.commons.MessageBox.alert("Please Enter the Unit Number12");
                            } else {
                                dataCollectionLayout.removeAllRows();
                                dataCollectionDialog.setTitle("Enter Your Comments");
                                var addCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
                                dataCollectionLayout.createRow(addCell.addContent(cmtValueText));
                                dataCollectionLayout.createRow(addCell.addContent(cmtText));
                                dataCollectionLayout.createRow(addCell.addContent(saveCmt));
                                dataCollectionLayout.createRow(addCell.addContent(cancelCmt));
                                dataCollectionLayout.createRow(addCell.addContent(commentResponse));
                                cmtValueText.setValue("");
                                commentResponse.setText("");
                                dataCollectionDialog.open();
                                getDataCollectionComments();
                            }
                        },
                    });
                } else {
                    mbox("WARNING", "", "Please Enter the Unit Number");
                }
            }
        });
        // this function is use to create comments 
        function createComments() {
            var newcommentssave = cmtText.getValue().trim();
            var contextId = CONTEXT_OBJECT.ContextId;
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumberTF.getValue()
                }
            };
            viewData.Projection = {
                UnitStatusKey: true,
                UnitKey: {
                    UnitKey: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(runtimeUnit) {
                    if (runtimeUnit.length > 0) {
                        var commentsData = {};
                        var createJSONData = {};
                        commentsData.UnitKey = runtimeUnit[0].UnitKey.UnitKey;
                        commentsData.Comment = newcommentssave;
                        commentsData.ContextObj = contextId;
                        commentsData.ContextSpecific = "true";
                        commentsData.CollectedAt = "DataCollectionSet";
                        createJSONData.JSONEntityData = commentsData;
                        createJSONData.schemaName = schemaPackName;
                        createJSONData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/CreateComments.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(createJSONData),
                            dataType: "json",
                            beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                            complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                            success: function(data) {
                                var enteredcomment = cmtValueText.getValue();
                                var append = sessionUserId.toString() + " [" + data + "] " + ": " + newcommentssave + "\n";
                                cmtValueText.setValue(append + "\n" + enteredcomment);
                                commentResponse.setText("Comments Sucessfully Saved");
                                cmtText.setValue("");
                            },
                            error: function(response) {
                                console.log("Request Failed==>", response);
                                if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                            },
                        });
                    } else commentResponse.setText("Please Enter Valid Unit Number");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                    else commentResponse.setText("Please Enter Valid Unit Number");
                },
            });
        }
        // this function is use to get comments.
        function getDataCollectionComments() {
            var unitNumber = unitNumberTF.getValue();
            var unitKey;
            var viewData = {};
            viewData.EntityName = "RuntimeUnitStatus";
            viewData.Match = {
                UnitKey: {
                    UnitNumber: unitNumber
                }
            };
            viewData.Projection = {
                UnitKey: {
                    UnitKey: true
                }
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    unitKey = data[0].UnitKey.UnitKey;
                    console.log("unitkey", unitKey);
                    cmtValueText.setValue("");
                    var viewData1 = {};
                    viewData1.EntityName = "Comments";
                    viewData1.Condition = [{
                        ColumnName: "UnitKey.UnitKey",
                        Value: unitKey
                    }, {
                        ColumnName: "CollectedAt",
                        Value: 'DataCollectionSet'
                    }];
                    viewData1.Projection = {
                        Comment: true,
                        CreationTime: true,
                        ContextObj: {
                            EmployeeName: true
                        }
                    };
                    viewData1.schemaName = schemaPackName;
                    viewData1.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData1),
                        dataType: "json",
                        beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                        complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                        success: function(finalvalue) {
                            console.log("sample", finalvalue.length);
                            for (var i = 0; i < finalvalue.length; i++) {
                                console.log("finalvalue", finalvalue);
                                var enteredcomment = cmtValueText.getValue();
                                var datevalue = finalvalue[i].CreationTime;
                                var splittedValue = datevalue.split("T")[0];
                                var creationDate = new Date(splittedValue);
                                console.log(creationDate);
                                var append = finalvalue[i].ContextObj.EmployeeName + " [" + creationDate.toDateString() + "] " + ": " + finalvalue[i].Comment + "\n";
                                cmtValueText.setValue(append + "\n" + enteredcomment);
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                            else commentResponse.setText("Invalid Service Name");
                        },
                    });
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) commentResponse.setText(JSON.stringify(response.responseText));
                    else commentResponse.setText("Invalid Service Name");
                },
            });
        }
        // End of comments
        // this function is use to conver string value to boolean.
        function stringToBoolean(string) {
            switch (string.toLowerCase()) {
                case "true":
                case "yes":
                case "1":
                    return true;
                case "false":
                case "no":
                case "0":
                case null:
                    return false;
                default:
                    return Boolean(string);
            }
        }
        dcDataTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            serialNumberValue = dcsModel.getProperty("SerialNumber", selectedRowIndex);
            if(serialNumberValue != null && serialNumberValue != "") {
            	addDCSButton.setEnabled(false);
            	csvReaderbutton.setEnabled(false);
            }
            console.log('Serial Number value-' + serialNumberValue);
        });
        var dcsComboBoxLabel = new sap.ui.commons.Label({
            text: "Select DCS Name",
            required :true 
        });
        var dcsComboBox = new sap.ui.commons.DropdownBox({});
        dcsComboBox.attachChange(function() {
        	dcsComboBox.setValueState(sap.ui.core.ValueState.Success);
            dcsName = dcsComboBox.getValue();
            console.log("dcsName..", dcsName);
            if (dcsName != "Please Select" && dcsName != "H" && dcsName != "P") {
                initializeGrid();
            } else if (dcsName == "H") {
                Sensorload();
            } else if (dcsName == "P") {
                Sensorload1();
            }
            serverResponse.setText("");
        });
        var equipmentComboBoxLabel = new sap.ui.commons.Label({
            text: "Select Equipment Name",
            required : true
        });
        var equipmentComboBox = new sap.ui.commons.DropdownBox({});
        equipmentComboBox.attachChange(function() {
            dcDataTable.unbindColumns();
            initializeGrid();
        });
        var equipmentNameTemplate = new sap.ui.core.ListItem({
            text: "{equipmentName>EquipmentName}"
        });
        equipmentComboBoxLabel.setVisible(false);
        equipmentComboBox.setVisible(false);
        var equipmentCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        equipmentCellMLC.setColSpan(2);
        equipmentCellMLC.addContent(controlsList);
        ///////////////////////////////////////////Loading Equipment Name ////////////////////////////////////////////////////
        function loadEquipment() {
            var viewData = {};
            viewData.EntityName = "Equipment";
            viewData.Condition = {};
            viewData.Projection = { EquipmentName: true };
            equipmentNameModel = new sap.ui.model.json.JSONModel();
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    var result = data;
                    console.log("EquipmentName...", result);
                    equipmentComboBox.removeAllItems();
                    equipmentComboBox.addItem(new sap.ui.core.ListItem({
                        text: "Please Select"}));
                    for (var indexEQP = 0; indexEQP < result.length; indexEQP++) equipmentComboBox.addItem(new sap.ui.core.ListItem({
                        text: result[indexEQP].EquipmentName
                    }));
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                },
            });
        }
        var controlsList = [equipmentComboBoxLabel, equipmentComboBox];
        layout.createRow(unitNumberTFLabel, unitNumberTF, searchDCSButton, commentDataCollection);
        layout.createRow(orderNumberTVLabel, orderNumberTV, rderItemNumberTVLabel, rderItemNumberTV, plannedCompletionDateTVLabel, plannedCompletionDateTV);
        layout.createRow(dcsComboBoxLabel, dcsComboBox, controlsList[0], controlsList[1]);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        layout.createRow(addDCSButton, removeDCSButton, csvReaderbutton);
        var dataCollectionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dataCollectionCellMLC.setColSpan(10);
        dataCollectionCellMLC.addContent(dcDataTable);
        layout.createRow(dataCollectionCellMLC);
        cleardata();

        function cleardata() {
            unitNumberTF.setValue("");
            orderNumberTV.setText('');
            rderItemNumberTV.setText('');
            plannedCompletionDateTV.setText('');
            dcsComboBox.removeAllItems();
            equipmentComboBox.removeAllItems();
            dcDataTable.unbindColumns();
        }
        return layout;
    }
});