ValidationRegex = {
    ATA_201_ALPHA_NUMERIC: /^[a-z0-9._ ]*$/i,
    ATA_202_NUMERIC: /^[0-9 ]*$/,
    ATA_203_ALPHABETS: /^[a-z ]*$/i,
    ATA_204_EMAIL: /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
    ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
    ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION: /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
    //ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-. ]?([0-9]{6})$/,
    ATA_207_PLUS_SYMBOL_WITH_NUMBER: /^\+?[0-9 ]*$/,
};
sap.ui.jsview("com.atachi.base.shopfloor.bmr.Data_Collection1", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Data_Collection1";
    },
    createContent: function(oController) {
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
        var commentLabel = new sap.ui.commons.Label({
            text: "You Exceed Limits write Comments:"
        });
        var commentArea = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '350px'
        });
        var serialNumberValue = 0;
        var ItemValue = '';
        // this function is use to search DCS results with respect of unit.
        var spDCSModel = new sap.ui.model.json.JSONModel();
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
                UnitNumber: BMR_UNIT_NUMBER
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
            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                if (data != null && data.length > 0) {
                    console.log("Data going to bind in TVs", data[0]);
                    spDCSModel.setData(data[0]);
                    sap.ui.getCore().setModel(spDCSModel, "SP_DCSModel");
                    SHOPFLOOR_DCS_UNIT_KEY = data[0].UnitKey.UnitKey;
                    var viewData = {};
                    viewData.EntityName = "BmrItem";
                    viewData.Condition = [{
                        ColumnName: "OperationName",
                        Value: SHOPFLOOR_OPERATION_NAME
                    }];
                    viewData.Projection = {
                        DCSName2: true
                    };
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
                        success: function(datavalue) {
                            var results = datavalue;
                            if (results != null && results.length > 0) {
                                if ((results[0].DCSName2 != null) && (results[0].DCSName2 != "")) {
                                    initializeGrid(results[0].DCSName2);
                                    dcsName = results[0].DCSName2;
                                    DCS_PANEL_OBJ2.setTitle(new sap.ui.core.Title({
                                        text: "Data Collection Set For::" + dcsName
                                    }));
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
                    serverResponse.setText("Please enter valid Unit Number");
                    //dcsComboBox.removeAllItems();
                    dcDataTable.unbindColumns();
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                else serverResponse.setText("Invalid Service Name");
            }
        });
        // creating text field for order number/
        var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        // creating DCS table.
        var dcDataTable = new sap.ui.table.DataTable({
            width: '3050px',
            visibleRowCount: 5,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var runtimeDCS = null;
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
        // this function is use to load DCS attribute into DCS table.
        function initializeGrid(dcsName) {
            if (SHOPFLOOR_DCS_UNIT_KEY != null) {
                //var dcsName = dcsComboBox.getValue();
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
                        var dcsCols = data;
                        if (data != null && data.length > 0) {
                            console.log("My Dcs", dcsCols);
                            var firstColumn = [{
                                "AttributeName": "SerialNumber",
                                "ModifiedAttributeName": "SerialNumber",
                            }];
                            firstColumn.push({
                                "AttributeName": "Axis",
                                "ModifiedAttributeName": "Axis",
                            });
                            for (var index = 0; dcsCols.length > index; index++) {
                                var currentRow = dcsCols[index];
                                if (currentRow.AttributeName != null && currentRow.LowerLimit != null && currentRow.UpperLimit != null) {
                                    if (currentRow.AttributeType == "DecimalFloat") {
                                        dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + roundUsing(Math.floor, currentRow.LowerLimit, 3) + " - " + roundUsing(Math.floor, currentRow.UpperLimit, 3) + "," + "Def:" + currentRow.DefaultValue + "]";
                                        console.log("1", dcsCols[index].ModifiedAttributeName);
                                        console.log("2", dcsCols[index]);
                                        firstColumn.push(dcsCols[index]);
                                    } else {
                                        dcsCols[index].ModifiedAttributeName = currentRow.AttributeName + "[" + currentRow.LowerLimit + " - " + currentRow.UpperLimit + "," + "Def:" + currentRow.DefaultValue + "]";
                                        console.log("3", dcsCols[index]);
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
                            viewData.Cmd = "GETDCSITEM";
                            viewData.UnitKey = SHOPFLOOR_DCS_UNIT_KEY;
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                                //url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                dcsDialog.close();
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
            text: "AddDCS",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                //var dcsName = dcsComboBox.getValue();
                if (dcsName != "") {
                    saveDCSResponseTV.setText("");
                    dcsItemLayout.removeAllRows();
                    console.log("runtimeDCS11", runtimeDCS);
                    if (runtimeDCS != null) {
                        for (var index = 0; index < runtimeDCS.length; index++) {
                            if (runtimeDCS[index].AttributeName != null && runtimeDCS[index].AttributeName != "" && runtimeDCS[index].AttributeName != "SerialNumber" && runtimeDCS[index].AttributeName != "Axis") {
                                var label = new sap.ui.commons.Label().setText(runtimeDCS[index].ModifiedAttributeName);
                                var attrNameString = runtimeDCS[index].AttributeName.replace(/\s+/g, '');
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
                                //textTF.setValue(runtimeDCS[index].DefaultValue);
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
                        //console.log("New row created with ",attrNameString);
                        // this button is use to save runtime dcs attribute data.
                        var saveDCSDataButton = new sap.ui.commons.Button({
                            text: "Save",
                            style: sap.ui.commons.ButtonStyle.Accept,
                            press: function() {
                                //saveDCSResponseTV.setText("Saving data inprograss...");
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
                                            var attributeType = cureentDCSObj.AttributeType;
                                            if (attributeName != null && attributeName != "" && attributeName != "SerialNumber" && attributeName != "Axis") {
                                                var textTF = sap.ui.getCore().byId(attributeNameId);
                                                ItemValue = textTF.getValue();
                                                console.log("ItemValue", ItemValue);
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
                                                                console.log('IntegerItemValue:', currentValue);
                                                                if (currentValue >= lowVal && currentValue <= upVal) {
                                                                    textTF.setValueState(sap.ui.core.ValueState.OK);
                                                                } else {
                                                                    textTF.setEditable(false);
                                                                    saveDCSDataButton.setEnabled(false);
                                                                    dcsdeviationjson.lowVal = cureentDCSObj.LowerLimit;
                                                                    dcsdeviationjson.upVal = cureentDCSObj.LowerLimit;
                                                                    dcsArraytest.concat(dcsdeviationjson);
                                                                    //dcsArraytest.push(dcsdeviationjson);
                                                                    dcsdeviationdata[dcsdeviationdata.length] = cureentDCSObj;
                                                                    dcsdeviationvalue[dcsdeviationvalue.length] = currentValue;
                                                                }
                                                                //if(ItemValue != '' && ItemValue.charAt("0") != " " && (ItemValue.match(ValidationRegex.ATA_202_NUMERIC ))){		 
                                                                /*else{
                                                                	console.log("NOk",dcsName+","+attributeName+","+currentValue+","+lowVal+","+lowVal+","+SHOPFLOOR_OPERATION_NAME);
                                                                	saveDCSResponseTV.setText("Please Enter the correct Input");}
                                                                }*/
                                                                break;
                                                            case "Boolean":
                                                                dcsData[attributeName] = ItemValue;
                                                                break;
                                                            case "DecimalFloat":
                                                                var currentValue = parseFloat(ItemValue);
                                                                var lowVal = cureentDCSObj.LowerLimit;
                                                                var upVal = cureentDCSObj.UpperLimit;
                                                                console.log('DItemValue:', currentValue);
                                                                dcsData[attributeName] = parseFloat(ItemValue);
                                                                if (currentValue >= cureentDCSObj.LowerLimit && currentValue <= cureentDCSObj.UpperLimit) {
                                                                    textTF.setValueState(sap.ui.core.ValueState.OK);
                                                                } else {
                                                                    textTF.setEditable(false);
                                                                    saveDCSDataButton.setEnabled(false);
                                                                    dcsdeviationjson.lowVal = cureentDCSObj.LowerLimit;
                                                                    dcsdeviationjson.upVal = cureentDCSObj.LowerLimit;
                                                                    dcsArraytest.concat(dcsdeviationjson);
                                                                    //dcsArraytest.push(dcsdeviationjson);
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
                                        //
                                        console.log('dcsDeviationdataitemvalue:', dcsArraytest);
                                        console.log('saveDCSDataButtonState:', saveDCSDataButton.getEnabled());
                                        if (!saveDCSDataButton.getEnabled()) {
                                            //if((ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
                                            console.log("Ok", dcsName + "," + attributeName + "," + currentValue + "," + lowVal + "," + lowVal + "," + SHOPFLOOR_OPERATION_NAME);
                                            /*	;*/
                                            saveFlag = false;
                                            //textTF.setEditable(false);
                                            //saveDCSDataButton.setEnabled(false);
                                            dcsItemLayout.createRow(commentLabel, commentArea);
                                            console.log("comments--", comments);
                                            submitButton = new sap.ui.commons.Button({
                                                text: "Submit",
                                                style: sap.ui.commons.ButtonStyle.Accept,
                                                press: function() {
                                                    comments = commentArea.getValue().trim();
                                                    for (dev = 0; dev < dcsdeviationdata.length; dev++) {
                                                        //if(comments !=""){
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
                                                                url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                                                                    console.log("result..", data);
                                                                    //saveDCSResponseTV.setText(data);
                                                                    initializeGrid(dcsName);
                                                                }
                                                            });
                                                        } else {
                                                            //saveDCSResponseTV.setText("Please Correct input Fields");
                                                        }
                                                        /*		}else{
                                                        			saveDCSResponseTV.setText("Please Enter  Deviation Comments.");
                                                        			
                                                        		}	*/
                                                    }
                                                    commentArea.setValue("");
                                                }
                                            });
                                            dcsItemLayout.createRow(submitButton);
                                            dcsItemLayout.createRow(saveDCSResponseTV);
                                            ///}
                                            /*else{
                                            	saveDCSResponseTV.setText("Please Enter the correct Input");
                                            	console.log("NOk",dcsName+","+attributeName+","+currentValue+","+lowVal+","+lowVal+","+SHOPFLOOR_OPERATION_NAME);
                                            }*/
                                        }
                                        if (saveFlag) {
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
                                                    url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                                                        console.log("result..", data);
                                                        saveDCSResponseTV.setText(data);
                                                        initializeGrid(dcsName);
                                                    }
                                                });
                                                /*	if (ItemValue
                                                			.match(ValidationRegex.ATA_202_NUMERIC)&& (lowerLimit && upperLimit).match(ValidationRegex.ATA_205_FLOAT)) {
                                                		flag=true;
                                                	}
                                                	else{saveDCSResponseTV.setText("Please Correct input Fields");
                                                	flag=false;
                                                	}*/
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
        dcsDialog.setModal(true);
        dcsDialog.setWidth("660px");
        dcsDialog.setHeight("300px");

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        //dcsDialog.setAutoClose(false);
        dcsDialog.addButton(buttonClose);
        dcsDialog.setDefaultButton(buttonClose);
        // creating layout for DCS attribute.
        var saveDCSResponseTV = new sap.ui.commons.TextView();
        var dcsItemLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '990px',
            columns: 3,
            widths: ['220px', '260px', '220px', '260px']
        });
        //dcsItemLayout.createRow(dcsMLC);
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
                        url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                            console.log("Deleted value..", data);
                            initializeGrid(dcsName);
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
        importLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '600px',
            columns: 5,
            widths: ['100px', '100px', '100px', '90px', '90px']
        });
        /*	var saveCSVButton = new sap.ui.commons.Button({
        		text : "Save Data",
        		style : sap.ui.commons.ButtonStyle.Accept,
        		press : SaveData
        	});*/
        var pageHTML = null;

        function fileDialog() {
            var unit = BMR_UNIT_NUMBER;
            //var dcs = dcsComboBox.getValue();
            if (unit != '' && dcs != '') {
                saveDCSResponseTV.setText("");
                console.log("hiii...");
                pageHTML = new sap.ui.core.HTML({
                    content: '<head>' + '<title></title>' + '<meta charset="utf-8" />' + '<script type="text/javascript">' + '</script>' + '<input type="file" id="fileUpload" />' +
                        /*'<input type="button" id="filter" name="filter" onclick= "'+calcRoute()+'" value="Filter" />'+*/
                        '<hr />' + '<div id="dvCSV">' + ' </div>' + '</body>'
                });
                importDialog = new sap.ui.commons.Dialog();
                importDialog.setKeepInWindow(true);
                importDialog.setTitle("Read Data");
                importDialog.setWidth("700px");
                importDialog.setHeight("300px");
                importDialog.setAutoClose(false);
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
        var dataCollectionDialog = new sap.ui.commons.Dialog({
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
        /*
        						var cmtText = sap.ui.getCore().byId(
        								"newcommentId_Datacollection");
        						if (cmtText === undefined)*/
        var cmtText = new sap.ui.commons.TextArea({
            tooltip: 'Comments Area',
            width: '450px'
        });
        /*	var cmtValueText = sap.ui.getCore().byId(
        			"existingcomment_Datacollection");
        	if (cmtValueText === undefined)*/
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
                //dataCollectionDialog.close();
                commentResponse.setText("");
            }
        });
        var commentResponse = new sap.ui.commons.TextView({
            tooltip: "Results"
        });
        var commentDataCollection = new sap.ui.commons.Button({
            text: "Comments2",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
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
                        UnitNumber: BMR_UNIT_NUMBER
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
                    url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                    UnitNumber: BMR_UNIT_NUMBER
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
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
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
                            url: "/" + schemaPackName + "/xsds/shopfloor/CreateComments.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(createJSONData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                var enteredcomment = cmtValueText.getValue();
                                var append = sessionUserId.toString() + " [" + data + "] " + ": " + newcommentssave + "\n";
                                cmtValueText.setValue(append + "\n" + enteredcomment);
                                commentResponse.setText("Comments Sucessfully Saved");
                                cmtText.setValue("");
                                dataCollectionDialog.close();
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
            var unitNumber = BMR_UNIT_NUMBER;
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
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    if (data.length > 0) {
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
                            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData1),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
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
                    } else commentResponse.setText("No Comments Found");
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
            console.log('Serial Number value-' + serialNumberValue);
        });
        var dcsLabel = new sap.ui.commons.Label().setText("DCS Name:");
        
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        layout.createRow(addDCSButton, removeDCSButton, commentDataCollection);
        var dataCollectionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dataCollectionCellMLC.setColSpan(10);
        dataCollectionCellMLC.addContent(dcDataTable);
        layout.createRow(dataCollectionCellMLC);
        return layout;
    }
});