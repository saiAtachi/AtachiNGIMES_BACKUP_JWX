ValidationRegex = {
    ATA_201_ALPHA_NUMERIC: /^[a-z0-9._ ]*$/i,
    ATA_202_NUMERIC: /^[0-9 ]*$/,
    ATA_203_ALPHABETS: /^[a-z ]*$/i,
    ATA_204_EMAIL: /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
    ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
    ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION: /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
    ATA_207_PLUS_SYMBOL_WITH_NUMBER: /^\+?[0-9 ]*$/,
};
sap.ui.jsview("com.atachi.base.shopfloor.bmrReport.Data_Collection", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmrReport.Data_Collection";
    },
    createContent: function(oController) {
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '3070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var dcsDataTable = new sap.ui.table.DataTable({
            visibleRowCount: 4,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        var viewData = {};
        viewData.EntityName = "DataCollectionSetAttribute";
        viewData.Condition = [{
            ColumnName: "DcsName",
            Value: DcsName1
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
                    var ind = firstColumn.length;
                    console.log("innd", ind);
                    firstColumn.push({
                        "AttributeName": "Axis",
                        "ModifiedAttributeName": "Axis",
                    });
                    dcsCols = firstColumn;
                    var viewData = {};
                    viewData.EntityName = DcsName1;
                    viewData.Cmd = "GETDCSITEMVALUE";
                    viewData.UnitNumber = BMR_UNIT_NUMBER;
                    viewData.OperationName = OperationValue;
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
                            if (data.length > 0) {
                                console.log("dcsVals" + JSON.stringify(data) + data.length);
                                var dcsModel = new sap.ui.model.json.JSONModel();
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
                                dcsDataTable.setModel(dcsModel);
                                dcsDataTable.bindAggregation("columns", "/dcsCols", function(sId, oContext) {
                                    var textTF = new sap.ui.commons.TextField();
                                    textTF.setEditable(false);
                                    return new sap.ui.table.Column(sId, {
                                        label: "{ModifiedAttributeName}",
                                        template: textTF.bindValue(oContext.getProperty("AttributeName")),
                                    });
                                });
                                dcsDataTable.bindRows("/dcsRows");
                            }
                        },
                        error: function(response) {
                            console.log("Request Failed==>", response);
                            serverResponse.setText("Table not created in Designer Dcs");
                        },
                    });
                }
            }
        });

        function roundUsing(func, number, prec) {
            var tempnumber = number * Math.pow(10, prec);
            tempnumber = func(tempnumber);
            return tempnumber / Math.pow(10, prec);
        }
        var dataCollectionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dataCollectionCellMLC.setColSpan(10);
        dataCollectionCellMLC.addContent(dcsDataTable);
        layout.createRow(dataCollectionCellMLC);
        return layout;
    }
});