var BMR_UNIT_NUMBER = null;
var BMR_ORDER_UNIT_KEY = null;
var DcsName1 = null;
var DcsName2 = null;
var OperationValue = null;
var RECIPE_PENAL_OBJ = null;
var Weighing_PENAL_OBJ = null;
var DCSValue = null;
var workInstructionAllObjects = [];
var printTempData = null;
var Quantity = null;
var printOperations = {};
var deviationAllObject = [];
var operationPrintObject = [];
var dcsAllObject = [];
var dateAttributes = [];
var rowData = [];
var unitmfgdataformat = null;
var workfolw = null;
var Unit_Key = null;
var bmrObject = [];
var bmrObject1 = null;
var setArray = [];

var ABBREVIATION_PANEL_OBJ = null;
var RECIPES_PANEL_OBJ = null;
var WEIGHING_PANEL_OBJ = null;
var bold = sap.ui.commons.LabelDesign.Bold;
var i = 1;
ValidationRegex = {
    ATA_201_ALPHA_NUMERIC: /^[a-z0-9._ ]*$/i,
    ATA_202_NUMERIC: /^[0-9 ]*$/,
    ATA_203_ALPHABETS: /^[a-z ]*$/i,
    ATA_204_EMAIL: /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
    ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
    ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION: /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
    ATA_207_PLUS_SYMBOL_WITH_NUMBER: /^\+?[0-9 ]*$/,
};
sap.ui.jsview("com.atachi.base.shopfloor.ProcessSetBMR2", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.ProcessSetBMR2";
    },
    createContent: function(oController) {
        console.log('Screen ProcessSetBMR2.view');
        var graphvalue = [];
        var protocol = '';
        var parts = (document.URL.substring()).split("://");
        if (parts.length == 2) {
            protocol = parts[0] + "://";
            rest = parts[1].split("/");
        } else {
            protocol = "";
            rest = parts[0].split("/");
        }
        xsOdataService = protocol + rest[0] + "/"+schemaPackName+"";
        var flag1 = true;
        var flag2 = true;
        var flag = true;
        var batchManufacturingRecord = null;
        var finishedgoodrecord = null;
        var bmrItemName = null;
        var layout = null;
        var unitNumberLabel = null;
        var unitNumberTF = null;
        var serverResponse = null;
        var wiArr = null;
        var DeviationCols = {
            "cols": [{
                "ColumnName": "Unit Number",
                "BindingAttribute": "UnitObj/UnitNumber"
            }, {
                "ColumnName": "DCS Source",
                "BindingAttribute": "DataSource"
            }, {
                "ColumnName": "DCS Source Name",
                "BindingAttribute": "DataSourceName"
            }, {
                "ColumnName": "OpenedAt",
                "BindingAttribute": "OpenedAt"
            }, {
                "ColumnName": "OpenedBy",
                "BindingAttribute": "OpenedContextObj/EmployeeName"
            }, {
                "ColumnName": "ClosedAt",
                "BindingAttribute": "ClosedAt"
            }, {
                "ColumnName": "ClosedBy",
                "BindingAttribute": "ClosedContextObj/EmployeeName"
            }, {
                "ColumnName": "Deviation Status",
                "BindingAttribute": "Status"
            }, ]
        };

        function getRandomInt(min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        }
        var imageId1 = "BmrImage" + getRandomInt(1, 100);
        var imageId2 = "BmrImage" + getRandomInt(1, 100);
        var oImg1 = new sap.ui.commons.Image(imageId1, {
            tooltip: 'Picture of Contact',
            height: '400px',
            width: '500px'
        });
        var oImg2 = new sap.ui.commons.Image(imageId2, {
            tooltip: 'Picture of Contact',
            height: '400px',
            width: '500px'
        });
        layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px']
        });
        layout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 6,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px']
        });
        unitNumberLabel = new sap.ui.commons.Label({
            text: "Batch Number:"
        });
        unitNumberTF = new sap.ui.commons.TextField({});
        unitNumberBtn = new sap.ui.commons.Button({
            text: "Search",
            press: function() {
                processDataPrintButton.setEnabled(true);
                operationPrintObject = [];
                deviationAllObject = [];
                dcsAllObject = [];
                graphvalue = [];
                if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '') {
                    serverResponse.setText("");
                    Unit_Key = UnitKey(unitNumberTF.getValue());
                    console.log("UnitKeyvalue" + Unit_Key);
                    if (Unit_Key != null) {
                        workfolw = workfolwNames(Unit_Key);
                    }
                    var bmrRequest = {};
                    bmrRequest.EntityName = "BmrItem";
                   
                    bmrRequest.Match = {
                        BmrName: {
                            WorkFlowName: workfolw
                        }
                    };
                    
                    bmrRequest.schemaName = schemaPackName;
                    bmrRequest.cdsName    = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(bmrRequest),
                        dataType: "json",
                        async: false,
                        beforeSend: function(data) {
                            sap.ui.core.BusyIndicator.show(0);
                        },
                        complete: function(data) {
                            sap.ui.core.BusyIndicator.hide();
                        },
                        success: function(data) {
                            if (data.length > 0) {
                                bmrObject = [];
                                bmrObject1 = [];
                                bmrObject = data;
                                bmrObject1 = data[0];
                                if (bmrObject1 != null) {
                                    var wiPanel = new sap.ui.commons.Panel();
                                    wiPanel.setTitle(new sap.ui.core.Title({
                                        text: "Work Instructions"
                                    }));
                                    bmrItemName = bmrObject1.BmrItemName;
                                    wiArr = [];
                                    if (bmrObject1.WorkInstructionName1 != null && bmrObject1.WorkInstructionName1 != "") wiArr[wiArr.length] = bmrObject1.WorkInstructionName1;
                                    if (bmrObject1.WorkInstructionName2 != null && bmrObject1.WorkInstructionName2 != "") wiArr[wiArr.length] = bmrObject1.WorkInstructionName2;
                                } else {
                                }
                            } else {
                                sap.ui.core.BusyIndicator.hide();
                            }
                        },
                        error: function(response) {
                            sap.ui.core.BusyIndicator.hide();
                            console.log("Request Failed==>", response);
                            if (response.responseText.indexOf('<html>') == -1) serverResponse.setText(JSON.stringify(response.responseText));
                            else serverResponse.setText("Invalid Service Name");
                        }
                    });
                    if (Unit_Key != null) {
                        onChangeUnitNumber(unitNumberTF.getValue());
                    }
                } else serverResponse.setText("Please Enter the Lot Number.");
            }
        });
        serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var fileLayout1 = new sap.ui.commons.layout.MatrixLayout();
        var imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseDT1 = new sap.ui.commons.layout.MatrixLayoutCell();
        recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        weighingMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
       
        imageMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        imageMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
        abbreviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();
       
        deviationMLC = new sap.ui.commons.layout.MatrixLayoutCell();

        function UnitKey(lotnumber) {
            console.log("Inside" + lotnumber);
            var Unit_Key;
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "Unit";
            oAttributeMapData.Condition = [{
                ColumnName: "UnitNumber",
                Value: lotnumber
            }];
            oAttributeMapData.Projection = {
                UnitKey: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data.length > 0) {
                        Unit_Key = data[0].UnitKey;
                    } else {
                        mbox("ERROR", "Batch Number", "Entered Batch Number is Invalid");
                        processDataPrintButton.setEnabled(false);
                        return false;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return Unit_Key;
        }

        function workfolwNames(UnitKey) {
            console.log("Inside" + UnitKey);
            var WorkFlowName;
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "RuntimeUnitStatus";
            oAttributeMapData.Condition = [{
                ColumnName: "UnitKey.UnitKey",
                Value: UnitKey
            }];
            oAttributeMapData.Projection = {
                WorkFlowName: true
            };
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    WorkFlowName = data[0].WorkFlowName;
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1)
                    	ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
            return WorkFlowName;
        }

        function onChangeUnitNumber(unitNumber) {
            ounitMfgLabel = new sap.ui.commons.Label({
                design: bold
            });
            serverResponseDT.removeAllContent();
            var headerPanel = new sap.ui.commons.Panel({
                height: '150px'
            });
            headerPanel.setTitle(new sap.ui.core.Title({
                text: "BATCH MANUFACTURING RECORD"
            }));
            headerPanel.setShowCollapseIcon(false);
            headerPanel.addStyleClass("bmrDataOk");;
            var oheaderMatrix = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                width: '1000px',
                columns: 4
            });
            oheaderMatrix.setWidths('100px', '250px', '100px', '250px');
            var FinishedGood = {};
            FinishedGood.EntityName = "FinishedGoodStore";
            FinishedGood.Condition = [{
                ColumnName: "BatchNumber",
                Value: unitNumberTF.getValue()
            }];
            FinishedGood.Projection = {
                ApprovedQuantity: true
            };
            console.log(FinishedGood);
            FinishedGood.schemaName = schemaPackName;
            FinishedGood.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(FinishedGood),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data1) {
                    if (data1.length > 0) {
                        serverResponse.setText("");
                     
                        if (data1 != null && data1 != undefined) {
                            console.log(data1);
                            finishedgoodrecord = data1[0].ApprovedQuantity;
                            console.log(finishedgoodrecord);
                        } else {
                            finishedgoodrecord = "";
                        }
                    }
                },
                error: function(response) {
                    sap.ui.core.BusyIndicator.hide();
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                }
            });
            var oMapData = {};
            oMapData.EntityName = "Unit";
            oMapData.Condition = [{
                ColumnName: "UnitNumber",
                Value: unitNumber
            }];
            oMapData.Projection = {
                PartKey: {
                    PartName: true,
                    PartDescription: true,
                    UOM: true,
                    ExpirationDate: true
                },
                OrderItemObj: {
                    OrderKey: {
                        OrderKey: true
                    },
                    BomKey: {
                        BatchQuantity: true,
                        UOM: true,
                        BatchSize: true,
                        BatchSizeUOM: true
                    },
                    Quantity: true,
                },
                UnitKey: true
            };
            oMapData.schemaName = schemaPackName;
            oMapData.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    if (data.length > 0) {
                        serverResponse.setText("");
                        batchManufacturingRecord = data;
                        oheaderMatrix.createRow(new sap.ui.commons.Label({
                            text: "Product Name::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: data[0].PartKey.PartName,
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: "Strength::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: "",
                            design: bold
                        }));
                        oheaderMatrix.createRow(new sap.ui.commons.Label({
                            text: "BMR NO::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: bmrItemName,
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: "Batch Size in " + data[0].OrderItemObj.BomKey.UOM + "::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: finishedgoodrecord + " " + data[0].OrderItemObj.BomKey.UOM,
                            design: bold
                        }));
                        oheaderMatrix.createRow(new sap.ui.commons.Label({
                            text: "Product Code::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: data[0].PartKey.PartDescription,
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: "Batch Size in Unit::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: finishedgoodrecord + " " + data[0].OrderItemObj.BomKey.BatchSizeUOM,
                            design: bold
                        }));
                        oheaderMatrix.createRow(new sap.ui.commons.Label({
                            text: "Shelf Life::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: data[0].PartKey.ExpirationDate,
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: "Batch No::",
                            design: bold
                        }), new sap.ui.commons.Label({
                            text: unitNumber,
                            design: bold
                        }));
                        oheaderMatrix.createRow(new sap.ui.commons.Label({
                            text: "Date Of Mfg::",
                            design: bold
                        }), ounitMfgLabel);
                      
                        headerPanel.addContent(oheaderMatrix);
                        serverResponseDT.setColSpan(10);
                        serverResponseDT.addContent(headerPanel);
                        layout.createRow(serverResponseDT);
                    } else {
                        serverResponse.setText("Invalid Batch No.");
                    }
                },
                error: function(response) {
                    sap.ui.core.BusyIndicator.hide();
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                }
            });
            BMR_ORDER_UNIT_KEY = batchManufacturingRecord[0].OrderItemObj.OrderKey.OrderKey;
            var oUnitMfgdate = {};
            oUnitMfgdate.EntityName = "RuntimeUnitStatus";
            oUnitMfgdate.Condition = [{
                ColumnName: "UnitKey.UnitKey",
                Value: batchManufacturingRecord[0].UnitKey
            }, {
                ColumnName: "NextOperationName",
                Value: "End"
            }];
            oUnitMfgdate.schemaName = schemaPackName;
            oUnitMfgdate.cdsName    = cdsName;
            
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oUnitMfgdate),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(unitMfgdata) {
                    console.log('RuntimeUnitStatusMfgData:', unitMfgdata)
                    if (unitMfgdata.length > 0) {
                        unitmfgdataformat = new Date(unitMfgdata[0].LastModifiedTime)
                        ounitMfgLabel.setText(unitmfgdataformat);
                    }
                },
                error: function(response) {
                    sap.ui.core.BusyIndicator.hide();
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                }
            })
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "WorkInstruction";
            oAttributeMapData.Condition = [{
                ColumnName: "WorkInstructionName",
                Value: wiArr,
                ConType: "or"
            }];
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName    = cdsName;

            $.ajax({
                async: false,
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    workInstructionAllObjects = [];
                    for (var wiIndex = 0; wiIndex < data.length; wiIndex++) {
                        if (data[wiIndex].IsFreeText == "TRUE") {
                            var freeTextData = new sap.ui.commons.TextView({
                                design: sap.ui.commons.TextViewDesign.H3,
                                text: data[wiIndex].FreeTextArea
                            });
                            var wiPanel = new sap.ui.commons.Panel({
                                height: '200px'
                            });
                            wiPanel.setTitle(new sap.ui.core.Title({
                                text: data[wiIndex].WorkInstructionName
                            }));
                            var wiPanelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
                            wiPanelMLC.setColSpan(10);
                            wiPanel.addContent(freeTextData);
                            serverResponseDT.setColSpan(10);
                            serverResponseDT.addContent(wiPanel);
                            layout.createRow(serverResponseDT);
                            
                            var printWorkInstructions = {};
                            printWorkInstructions.panelTitle = data[wiIndex].WorkInstructionName;
                            printWorkInstructions.freeTextData = data[wiIndex].FreeTextArea;
                            workInstructionAllObjects[workInstructionAllObjects.length] = printWorkInstructions;
                        }
                    }
                },
                error: function(response) {
                    sap.ui.core.BusyIndicator.hide();
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) 
                    	serverResponse.setText(JSON.stringify(response.responseText));
                    else serverResponse.setText("Invalid Service Name");
                }
            });
            BMR_UNIT_NUMBER = unitNumber;
            Quantity = null;
            if (ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity != undefined) {
                Quantity = ACTIVE_CONFIGURATION_OBJ.SerializationLotQuantity;
            }
            //---------------------------------------------------------------------------
            ABBREVIATION_PANEL_OBJ = createPanelAndView("Abbreviation", "com.atachi.base.shopfloor.bmrReport.Abbreviation");
            abbreviationMLC.removeAllContent();
            abbreviationMLC.setColSpan(10);
            abbreviationMLC.addContent(ABBREVIATION_PANEL_OBJ);
            serverResponseDT.setColSpan(10);
            serverResponseDT.addContent(ABBREVIATION_PANEL_OBJ);
            layout.createRow(serverResponseDT);
            //---------------------------------------------------------------------------
            RECIPES_PANEL_OBJ = createPanelAndView("Recipes::" + BMR_UNIT_NUMBER, "com.atachi.base.shopfloor.bmrReport.Recipes");
            recipesMLC.removeAllContent();
            recipesMLC.setColSpan(10);
            serverResponseDT.setColSpan(10);
            serverResponseDT.addContent(RECIPES_PANEL_OBJ);
            layout.createRow(serverResponseDT);
            //---------------------------------------------------------------------------
            if (bmrObject1.FileName != null && bmrObject1.FileName != "" && bmrObject1.FileName != NaN) {
                var imgPanel = new sap.ui.commons.Panel({
                    height: '500px'
                });
                imgPanel.setTitle(new sap.ui.core.Title({
                    text: bmrObject1.FileName
                }));
                var type = "image/png";
                var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService.xsjs?BmrItemName=" + bmrItemName + "&ReloadCount=" + (++ReloadCount)+"&schemaName"+schemaPackName+"&cdsName"+cdsName;
                if (type == 'image/jpeg' || type == 'image/png') {
              
                    oImg1.setSrc(fileService);
                    oImg1.setAlt(bmrItemName + "_" + bmrItemName);
                    oImg1.setHeight("400px");
                    oImg1.setWidth("500px");
                    imageCell.removeAllContent();
                    imageCell.setColSpan(2);
                    imageCell.addContent(oImg1);
                    fileLayout.createRow("", imageCell);
                    imgPanel.addContent(fileLayout);
                    oImg1.rerender();
                    console.log('image created and placed' + fileService);
                    serverResponseDT.setColSpan(10);
                    serverResponseDT.addContent(imgPanel);
                    layout.createRow(serverResponseDT);
                } else {
                }
            }
            //---------------------------------------------------------------------------
            if (bmrObject1.FileName1 != null && bmrObject1.FileName1 != "" && bmrObject1.FileName1 != NaN) {
                var imgPanel = new sap.ui.commons.Panel({
                    height: '500px'
                });
                imgPanel.setTitle(new sap.ui.core.Title({
                    text: bmrObject1.FileName1
                }));
                var type = "image/png";
                var fileService = "/"+schemaPackName+"/xsds/shopfloor/bmrItemDownloadFileService1.xsjs?BmrItemName=" + bmrItemName + "&ReloadCount=" + (++ReloadCount)+"&schemaName"+schemaPackName+"&cdsName"+cdsName;
                if (type == 'image/jpeg' || type == 'image/png') {
                 
                    oImg2.setSrc(fileService);
                    oImg2.setAlt(bmrItemName + "_" + bmrItemName);
                    oImg2.setHeight("400px");
                    oImg2.setWidth("500px");
                    imageCell1.removeAllContent();
                    imageCell1.setColSpan(2);
                    imageCell1.addContent(oImg2);
                    fileLayout1.createRow("", imageCell1);
                    imgPanel.addContent(fileLayout1);
                    oImg2.rerender();
                    console.log('image created and placed' + fileService);
                    serverResponseDT.setColSpan(10);
                    serverResponseDT.addContent(imgPanel);
                    layout.createRow(serverResponseDT);
                } else {
                }
            }
            //---------------------------------------------------------------------------
            WEIGHING_PANEL_OBJ = createPanelAndView("Weighing and Dispensing::" + unitNumber, "com.atachi.base.shopfloor.bmrReport.Weighing and Dispensing");
            WEIGHING_PANEL_OBJ.setHeight("200px");
            serverResponseDT.setColSpan(10);
            serverResponseDT.addContent(WEIGHING_PANEL_OBJ);
            layout.createRow(serverResponseDT);
            //---------------------------------------------------------------------------
            if (bmrObject != null) {
                console.log("bmrObject...................", bmrObject);
                for (var index = 0; index < bmrObject.length; index++) {
                    printOperations = {};
                    printOperations.operationName = bmrObject[index].OperationName;
                    var OperationLabel = new sap.ui.commons.Label({
                        text: "",
                        design: bold,
                        width: '1070px',
                    });
                    OperationLabel.addStyleClass('blue');
                    OperationLabel.setText("*********************************************************************************  Operation::" + bmrObject[index].OperationName + "---" + "Starts Here" + "***********************************************************************************");
                    console.log("*********************************************************************************  Operation::" + bmrObject[index].OperationName + "---" + "Starts Here" + "***********************************************************************************");
                    serverResponseDT.setColSpan(10);
                    serverResponseDT.addContent(OperationLabel);
                    OperationValue = bmrObject[index].OperationName;
                    console.log("OperationValue", OperationValue);
                    layout.createRow(serverResponseDT);
                    if (bmrObject[index].DCSName1 != null && bmrObject[index].DCSName1 != "") {
                        var checkdcsName = "dcs1";
                        console.log("bmrObject1", bmrObject[index].DCSName1);
                        printOperations.dcsName1 = bmrObject[index].DCSName1;
                        DcsName1 = bmrObject[index].DCSName1;
                        dataCollectionSet(DcsName1, OperationValue, checkdcsName);
                        deviationCalls(DcsName1, OperationValue, checkdcsName);
                        plotSPCCHART(DcsName1, OperationValue, checkdcsName);
                    }
                    if (bmrObject[index].DCSName2 != null && bmrObject[index].DCSName2 != "") {
                        console.log("bmrObject2", bmrObject[index].DCSName2);
                        var checkdcsName = "dcs2";
                        printOperations.dcsName2 = bmrObject[index].DCSName2;
                        DcsName2 = bmrObject[index].DCSName2;
                        dataCollectionSet(DcsName2, OperationValue, checkdcsName);
                        deviationCalls(DcsName2, OperationValue, checkdcsName);
                        plotSPCCHART(DcsName2, OperationValue, checkdcsName);
                    }
                    //---------------------------------------------------------------------------
                    var LCCArray = [];
                    if (bmrObject[index].LCC1 != null && bmrObject[index].LCC1 != "") LCCArray[LCCArray.length] = bmrObject[index].LCC1;
                    if (bmrObject[index].LCC2 != null && bmrObject[index].LCC2 != "") LCCArray[LCCArray.length] = bmrObject[index].LCC2;
                    if (bmrObject[index].LCC3 != null && bmrObject[index].LCC3 != "") LCCArray[LCCArray.length] = bmrObject[index].LCC3;
                    if (LCCArray.length > 0) {
                        var llcviewData = {};
                        llcviewData.BatchNumber = unitNumber;
                        llcviewData.LCCName = LCCArray;
                        llcviewData.OperationName = bmrObject[index].OperationName;
                        llcviewData.len = LCCArray.length;
                        llcviewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                        llcviewData.schemaName = schemaPackName;
                        llcviewData.cdsName    = cdsName;
                        
                        $.ajax({
                            async: false,
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveLLCSetBMR.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(llcviewData),
                            dataType: "json",
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(datavalue) {
                                var tempLccName = "";
                                flag1 = true;
                                printOperations.data = datavalue;
                                if (datavalue.length > 0) {
                                    tempLccName = datavalue[0].LccName;
                                    var lccPanel = new sap.ui.commons.Panel({
                                        height: '200px'
                                    });
                                    lccPanel.setTitle(new sap.ui.core.Title({
                                        text: unitNumber + "_LCC_" + datavalue[0].LccName
                                    }));
                                    var olccMatrix = new sap.ui.commons.layout.MatrixLayout({
                                        layoutFixed: true,
                                        width: '1070px',
                                        columns: 7
                                    });
                                    olccMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                    lccPanel.addStyleClass("bmrDataNotOk");
                                    lccPanel.addContent(olccMatrix);
                                    serverResponseDT.setColSpan(10);
                                    serverResponseDT.addContent(lccPanel);
                                    for (var i = 0; i < datavalue.length; i++) {
                                        if (tempLccName == datavalue[i].LccName) {
                                            addLLCDataToLayout(datavalue[i], olccMatrix);
                                        } else {
                                            flag1 = true;
                                            var setPanel = new sap.ui.commons.Panel({
                                                height: '200px'
                                            });
                                            setPanel.setTitle(new sap.ui.core.Title({
                                                text: unitNumber + "_LCC_" + datavalue[i].LccName
                                            }));
                                            setPanel.addStyleClass("bmrDataNotOk");;
                                            var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                                layoutFixed: true,
                                                width: '1070px',
                                                columns: 7
                                            });
                                            oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
                                            setPanel.addContent(oMatrix);
                                            serverResponseDT.setColSpan(10);
                                            serverResponseDT.addContent(setPanel);
                                            addLLCDataToLayout(datavalue[i], oMatrix);
                                            tempLccName = datavalue[i].LccName;
                                        }
                                    }
                                }
                            }
                        });
                    }
                    //---------------------------------------------------------------------------
                    var YCRArray = [];
                    if (bmrObject[index].YCR1 != null && bmrObject[index].YCR1 != "") YCRArray[YCRArray.length] = bmrObject[index].YCR1;
                    if (bmrObject[index].YCR2 != null && bmrObject[index].YCR2 != "") YCRArray[YCRArray.length] = bmrObject[index].YCR2;
                    if (bmrObject[index].YCR3 != null && bmrObject[index].YCR3 != "") YCRArray[YCRArray.length] = bmrObject[index].YCR3;
                    if (YCRArray.length > 0) {
                        var viewData1 = {};
                        viewData1.BatchNumber = unitNumber;
                        viewData1.YCRName = YCRArray;
                        viewData1.OperationName = bmrObject[index].OperationName;
                        viewData1.len = YCRArray.length;
                        viewData1.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                        viewData1.schemaName = schemaPackName;
                        viewData1.cdsName    = cdsName;
                        
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveYCRBMR.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData1),
                            dataType: "json",
                            async: false,
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                tempYcrName = "";
                                tempSetName = "";
                                flag2 = true;
                                printOperations.ycrData = data;
                                if (data.length > 0) {
                                    tempYcrName = data[0].YcrName;
                                    tempSetName = data[0].SetName;
                                    var setPanel = new sap.ui.commons.Panel({
                                        height: '200px'
                                    });
                                    setPanel.setTitle(new sap.ui.core.Title({
                                        text: unitNumber + "_YCR_" + data[0].YcrName 
                                    }));
                                    var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                        layoutFixed: true,
                                        width: '1070px',
                                        columns: 7
                                    });
                                    oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                    setPanel.addStyleClass("bmrData");
                                    setPanel.addContent(oMatrix);
                                    serverResponseDT.setColSpan(10);
                                    serverResponseDT.addContent(setPanel);
                                    for (var i = 0; i < data.length; i++) {
                                        if (tempYcrName == data[i].YcrName) {
                                            if (tempSetName == data[i].SetName) {
                                                addYCCDataToLayout(data[i], oMatrix);
                                            } else {
                                                flag2 = true;
                                                var setPanel = new sap.ui.commons.Panel({
                                                    height: '200px'
                                                });
                                                setPanel.setTitle(new sap.ui.core.Title({
                                                    text: unitNumber + "_YCR_" + data[i].YcrName 
                                                }));
                                                setPanel.addStyleClass("bmrData");
                                                var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                                    layoutFixed: true,
                                                    width: '1070px',
                                                    columns: 7
                                                });
                                                oMatrix.setWidths('250px', '80px', '160px', '160px', '100px', '100px', '160px');
                                                setPanel.addContent(oMatrix);
                                                serverResponseDT.setColSpan(10);
                                                serverResponseDT.addContent(setPanel);
                                                addYCCDataToLayout(data[i], oMatrix);
                                                tempSetName = data[i].SetName;
                                            }
                                        } else {
                                            flag2 = true;
                                            var setPanel = new sap.ui.commons.Panel({
                                                height: '200px'
                                            });
                                            setPanel.setTitle(new sap.ui.core.Title({
                                                text: unitNumber + "_YCR_" + data[i].YcrName 
                                            }));
                                            setPanel.addStyleClass("bmrData");;
                                            var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                                layoutFixed: true,
                                                width: '1070px',
                                                columns: 7
                                            });
                                            oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                            setPanel.addContent(oMatrix);
                                            serverResponseDT.setColSpan(10);
                                            serverResponseDT.addContent(setPanel);
                                            addYCCDataToLayout(data[i], oMatrix);
                                            tempYcrName = data[i].YcrName;;
                                            tempSetName = data[i].SetName;
                                        }
                                    }
                                }
                            }
                        });
                    }
                    //---------------------------------------------------------------------------			
                    var PDSArray = [];
                    if (bmrObject[index].PDS1 != null && bmrObject[index].PDS1 != "") PDSArray[PDSArray.length] = bmrObject[index].PDS1;
                    if (bmrObject[index].PDS2 != null && bmrObject[index].PDS2 != "") PDSArray[PDSArray.length] = bmrObject[index].PDS2;
                    if (bmrObject[index].PDS3 != null && bmrObject[index].PDS3 != "") PDSArray[PDSArray.length] = bmrObject[index].PDS3;
                    if (PDSArray.length > 0) {
                        var viewData = {};
                        viewData.BatchNumber = unitNumber;
                        viewData.PDSName = PDSArray;
                        viewData.OperationName = bmrObject[index].OperationName;
                        viewData.len = PDSArray.length;
                        viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/shopfloor/RetrieveProcessSetBMR.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            async: false,
                            beforeSend: function(data) {
                                sap.ui.core.BusyIndicator.show(0);
                            },
                            complete: function(data) {
                                sap.ui.core.BusyIndicator.hide();
                            },
                            success: function(data) {
                                var tempPdsName = "";
                                var tempSetName = "";
                                flag = true;
                                printOperations.pdsData = data;
                                if (data.length > 0) {
                                    tempPdsName = data[0].PdsName;
                                    tempSetName = data[0].SetName;
                                    var setPanel = new sap.ui.commons.Panel({
                                        height: '200px'
                                    });
                                    setPanel.setTitle(new sap.ui.core.Title({
                                        text: unitNumber + "_PDS_" + data[0].PdsName + "/" + data[0].SetName
                                    }));
                                    var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                        layoutFixed: true,
                                        width: '1070px',
                                        columns: 7
                                    });
                                    oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                    setPanel.addStyleClass("bmrDataOk");
                                    setPanel.addContent(oMatrix);
                                    serverResponseDT.setColSpan(10);
                                    serverResponseDT.addContent(setPanel);
                                    for (var i = 0; i < data.length; i++) {
                                        if (tempPdsName == data[i].PdsName) {
                                            if (tempSetName == data[i].SetName) {
                                                addDataToLayout(data[i], oMatrix);
                                            } else {
                                                flag = true;
                                                var setPanel = new sap.ui.commons.Panel({
                                                    height: '200px'
                                                });
                                                setPanel.setTitle(new sap.ui.core.Title({
                                                    text: unitNumber + "_PDS_" + data[i].PdsName + "/" + data[i].SetName
                                                }));
                                                setPanel.addStyleClass("bmrDataOk");
                                                var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                                    layoutFixed: true,
                                                    width: '1070px',
                                                    columns: 7
                                                });
                                                oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                                setPanel.addContent(oMatrix);
                                                serverResponseDT.setColSpan(10);
                                                serverResponseDT.addContent(setPanel);
                                                addDataToLayout(data[i], oMatrix);
                                                tempSetName = data[i].SetName;
                                            }
                                        } else {
                                            flag = true;
                                            var setPanel = new sap.ui.commons.Panel({
                                                height: '200px'
                                            });
                                            setPanel.setTitle(new sap.ui.core.Title({
                                                text: unitNumber + "_PDS_" + data[i].PdsName + "/" + data[i].SetName
                                            }));
                                            setPanel.addStyleClass("bmrDataOk");;
                                            var oMatrix = new sap.ui.commons.layout.MatrixLayout({
                                                layoutFixed: true,
                                                width: '1070px',
                                                columns: 7
                                            });
                                            oMatrix.setWidths('250px', '100px', '160px', '160px', '100px', '100px', '160px');
                                            setPanel.addContent(oMatrix);
                                            serverResponseDT.setColSpan(10);
                                            serverResponseDT.addContent(setPanel);
                                            addDataToLayout(data[i], oMatrix);
                                            tempPdsName = data[i].PdsName;;
                                            tempSetName = data[i].SetName;
                                        }
                                    }
                                } else {
                                }
                            }
                        });
                    }
                    operationPrintObject[operationPrintObject.length] = printOperations;
                }
            }
        }

        function roundUsing(func, number, prec) {
            var tempnumber = number * Math.pow(10, prec);
            tempnumber = func(tempnumber);
            return tempnumber / Math.pow(10, prec);
        }

        function addYCCDataToLayout(data, layout) {
            var bold = sap.ui.commons.LabelDesign.Bold;
            if (data.Key == 'HeaderText') {
                var freeTextData = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H2,
                    text: data.Value
                });
                var oCell = new sap.ui.commons.layout.MatrixLayoutCell({
                    colSpan: 10
                });
                oCell.addContent(freeTextData);
                layout.createRow(oCell);
            } else {
                if (flag2) {
                    layout.createRow(new sap.ui.commons.Label({
                        text: "Process",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "Observation",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "StartTime",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "FinishTime",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "DoneBy",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "CheckedBy",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "Date",
                        design: bold
                    }));
                    flag2 = false;
                }
                var keysplit = data.Key.split("__");
                var keyLabel = new sap.ui.commons.Label({
                    text: keysplit[0] + "           " + keysplit[1]
                });
                keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                var valueLabel = new sap.ui.commons.TextField({
                    width: "100px",
                    enabled: false
                });
                valueLabel.setValue(data.Value);
                var startTimeLabel = new sap.ui.commons.Label({
                    text: data.StartTimeStamp
                });
                var finishTimeLabel = new sap.ui.commons.Label({
                    text: data.FinishTimeStamp
                });
                var donebyLabel = new sap.ui.commons.Label({
                    text: data.CreatedBy
                });
                var checkedbyLabel = new sap.ui.commons.Label({
                    text: data.CheckedBy
                });
                var dateLabel = new sap.ui.commons.Label({
                    text: data.CreatedTimeStamp
                });
                layout.createRow(keyLabel, valueLabel, startTimeLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);
            }
        }

        function addLLCDataToLayout(data, layout) {
            if (flag1) {
                layout.createRow(new sap.ui.commons.Label({
                    text: "",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "StartTime:",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: data.StartTimeStamp
                }), new sap.ui.commons.Label({
                    text: "FinishTime:",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: data.FinishTimeStamp
                }));
                layout.createRow(new sap.ui.commons.Label({
                    text: "",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "DoneBy",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: data.CreatedBy
                }), new sap.ui.commons.Label({
                    text: "CheckedBy",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: data.CheckedBy,
                }), new sap.ui.commons.Label({
                    text: "Date",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: data.CreatedTimeStamp,
                }));
                layout.createRow(new sap.ui.commons.Label({
                    text: "Parameter",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "EquipmentID",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "Observations",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "Capacity",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "Area",
                    design: bold
                }), new sap.ui.commons.Label({
                    text: "Remarks,if any",
                    design: bold
                }));
                flag1 = false;
            }
            var keyLabel = new sap.ui.commons.Label({
                text: data.Parameter
            });
            keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
            var valueLabel = new sap.ui.commons.Label({
                text: data.EquipmentID
            });
            var finishTimeLabel = new sap.ui.commons.Label({
                text: data.Observations
            });
            var donebyLabel = new sap.ui.commons.Label({
                text: data.Capacity
            });
            var checkedbyLabel = new sap.ui.commons.Label({
                text: data.Area
            });
            var dateLabel = new sap.ui.commons.Label({
                text: data.Remarks
            });
            layout.createRow(keyLabel, valueLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);
        }

        function addDataToLayout(data, layout) {
            var bold = sap.ui.commons.LabelDesign.Bold;
            if (data.Key == 'HeaderText') {
                var freeTextData = new sap.ui.commons.TextView({
                    design: sap.ui.commons.TextViewDesign.H2,
                    text: data.Value
                });
                var oCell = new sap.ui.commons.layout.MatrixLayoutCell({
                    colSpan: 10
                });
                oCell.addContent(freeTextData);
                layout.createRow(oCell);
            } else {
                if (flag) {
                    layout.createRow(new sap.ui.commons.Label({
                        text: "Process",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "Observation",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "StartTime",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "FinishTime",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "DoneBy",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "CheckedBy",
                        design: bold
                    }), new sap.ui.commons.Label({
                        text: "Date",
                        design: bold
                    }));
                    flag = false;
                }
                var keyLabel = new sap.ui.commons.Label({
                    text: data.Key
                });
                keyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
                var valueLabel = new sap.ui.commons.TextField({
                    width: "100px",
                    enabled: false
                });
                valueLabel.setValue(data.Value);
                var startTimeLabel = new sap.ui.commons.Label({
                    text: data.StartTimeStamp
                });
                var finishTimeLabel = new sap.ui.commons.Label({
                    text: data.FinishTimeStamp
                });
                var donebyLabel = new sap.ui.commons.Label({
                    text: data.CreatedBy
                });
                var checkedbyLabel = new sap.ui.commons.Label({
                    text: data.CheckedBy
                });
                var dateLabel = new sap.ui.commons.Label({
                    text: data.CreatedTimeStamp
                });
                layout.createRow(keyLabel, valueLabel, startTimeLabel, finishTimeLabel, donebyLabel, checkedbyLabel, dateLabel);
            }
        }

        function deviationCalls(dcsName, OperationValue, checkdcsName) {
            var viewData = {};
            viewData.EntityName = "Deviation";
            viewData.Match = {
                DataSourceName: dcsName,
                OperationName: OperationValue,
                UnitObj: {
                    UnitNumber: BMR_UNIT_NUMBER
                }
            };
            viewData.Projection = {
                OpenedAt: true,
                SequenceId: true,
                NotifiedTo: true,
                Notification: true,
                NotificationSent: true,
                Status: true,
                UnitObj: {
                    UnitNumber: true
                },
                DataSource: true,
                DataSourceName: true,
                ClosedAt: true,
                OpenedContextObj: {
                    EmployeeName: true
                },
                ClosedContextObj: {
                    EmployeeName: true
                }
            };
            viewData.OrderBy = [{
                ColumnName: "Status",
                Desc: true
            }];
            viewData.TimeZone = [{
                ColumnName: "OpenedAt"
            }, {
                ColumnName: "ClosedAt"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                async: false,
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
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
                        var DeviationTable = new sap.ui.table.DataTable({
                            width: '1060px',
                            selectionMode: sap.ui.table.SelectionMode.Single,
                            editable: true,
                        });
                        DeviationTable.setVisibleRowCount(5);
                        var DeviationModel = new sap.ui.model.json.JSONModel();
                        DeviationModel.setData({
                            DeviationRows: data,
                            DeviationCols: DeviationCols
                        });
                        var printDeviations = {};
                        printDeviations.DeviationCols = DeviationCols;
                        printDeviations.DeviationRows = data;
                        printDeviations.CheckDeviation = checkdcsName;
                        printDeviations.DeviationOperationValue = OperationValue;
                        printDeviations.DeviationName = dcsName;
                        deviationAllObject[deviationAllObject.length] = printDeviations;
                        DeviationTable.setModel(DeviationModel);
                        DeviationTable.bindAggregation("columns", "/DeviationCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        DeviationTable.bindRows("/DeviationRows");
                        var deviationPanel = new sap.ui.commons.Panel({
                            height: '200px'
                        });
                        deviationPanel.setTitle(new sap.ui.core.Title({
                            text: "Deviation::" + OperationValue + "::" + dcsName
                        }));
                        deviationPanel.addContent(DeviationTable);
                        deviationPanel.addStyleClass("devData");
                        serverResponseDT.setColSpan(10);
                        serverResponseDT.addContent(deviationPanel);
                        layout.createRow(serverResponseDT);
                    }
                }
            });
        }

        function dataCollectionSet(DcsName, OperationValue, checkdcsName) {
            var viewData = {};
            viewData.EntityName = "DataCollectionSetAttribute";
            viewData.Condition = [{
                ColumnName: "DcsName",
                Value: DcsName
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
            viewData.cdsName    = cdsName;
            $.ajax({
                async: false,
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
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
                        firstColumn.push({
                            "AttributeName": "Axis",
                            "ModifiedAttributeName": "Axis",
                        });
                        dcsCols = firstColumn;
                        var viewData = {};
                        viewData.EntityName = DcsName;
                        viewData.Cmd = "GETDCSITEMVALUE";
                        viewData.UnitNumber = BMR_UNIT_NUMBER;
                        viewData.OperationName = OperationValue;
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName    = cdsName;
                        $.ajax({
                            async: false,
                            type: "POST",
                            url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                                    var printDcs1 = {};
                                    printDcs1.checkDcsName = checkdcsName;
                                    printDcs1.DcsOperationName = OperationValue;
                                    printDcs1.Name = DcsName;
                                    printDcs1.Column = dcsCols;
                                    printDcs1.Rows = data;
                                    dcsAllObject[dcsAllObject.length] = printDcs1;
                                    var dcsDataTable = new sap.ui.table.DataTable({
                                        visibleRowCount: 6,
                                        selectionMode: sap.ui.table.SelectionMode.Single,
                                        editable: true,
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
                                    var dcsPanel = new sap.ui.commons.Panel({
                                        height: '200px'
                                    });
                                    dcsPanel.setTitle(new sap.ui.core.Title({
                                        text: "DCS Collected At:" + OperationValue + "::" + DcsName
                                    }));
                                    dcsPanel.addStyleClass("dcsData");
                                    dcsPanel.addContent(dcsDataTable);
                                    serverResponseDT.setColSpan(10);
                                    serverResponseDT.addContent(dcsPanel);
                                    layout.createRow(serverResponseDT);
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
        }
        //This function is to plot the SPC chart
        function plotSPCCHART(DcsName, OperationValue, checkdcsName) {
            var selectedDCS = DcsName;
            var attributeName = null;
            var upperLimit = null;
            var lowerLimit = null;
            $.get(xsOdataService + "/SPCDCSNAME.xsodata/DCSNAMEParameters(DCSNAME='" + selectedDCS + "')/Results?$format=json", function(data1) {
                returnValue1 = data1;
                console.log("Axis", data1.d.results);
                for (var index = 0; data1.d.results.length > index; index++) {
                    attributeName = data1.d.results[index].AttributeName;
                    upperLimit = data1.d.results[index].UpperLimit;
                    lowerLimit = data1.d.results[index].LowerLimit;
                }
                creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, 'LHS', checkdcsName);
                creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, 'RHS', checkdcsName);
            }, "json");
        }

        function creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, axis, checkdcsName) {
            var oModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = selectedDCS;
            viewData.Axis = axis;
            viewData.UnitNumber = BMR_UNIT_NUMBER;
            viewData.OperationName = OperationValue;
            viewData.Cmd = "GETALL";
            viewData.schemaName = schemaPackName;
            viewData.cdsName    = cdsName;
            $.ajax({
                async: false,
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                        oModel.setData({
                            businessData: data
                        });
                        flag = true;
                        for (var index = 0; data.length > index; index++) {
                            data[index]["Upper_Limit"] = upperLimit;
                            data[index]["Lower_Limit"] = lowerLimit;
                        }
                        var oDataset = new sap.viz.ui5.data.FlattenedDataset({
                            dimensions: [{
                                    axis: 1, 
                                    name: 'Serial',
                                    value: '{SerialNumber}'
                                }],
                            measures: [
                                {
                                    name: attributeName, 
                                    value: "{" + attributeName + "}"    
                                }, {
                                    name: 'Lower_Limit',
                                    value: '{Lower_Limit}'
                                }, {
                                    name: 'Upper_Limit',
                                    value: '{Upper_Limit}'
                                }
                            ],
                            data: {
                                path: "/businessData"
                            }
                        });
                        
                        var lineid = "Line" + checkdcsName + getRandomInt(1, 100) + axis;
                        var graphPrint = {};
                        graphPrint.GraphCheck = checkdcsName;
                        graphPrint.GraphAxis = axis;
                        graphPrint.GraphDcsName = selectedDCS;
                        graphPrint.GraphOperationName = OperationValue;
                        graphPrint.GraphAttribute = attributeName;
                        graphPrint.LineId = lineid;
                        graphvalue[graphvalue.length] = graphPrint;
                        var oLineSPCChart = new sap.viz.ui5.Line(lineid, {
                            width: "100%",
                            height: "300px",
                            plotArea: {
                            },
                            xAxis: {
                                maxSizeRatio: 0.2
                            },
                            yAxis: {
                                scale: {
                                    fixedRange: true,
                                    minValue: 5.8000,
                                    maxValue: 6.2000
                                }
                            },
                            toolTip: {
                                postRender: function(tooltipDomNode) {
                                    var measureLabel = tooltipDomNode.selectAll('.v-body-measure-label');
                                    var measureValue = tooltipDomNode.selectAll('.v-body-measure-value');
                                    var dimensionLabel = tooltipDomNode.selectAll('.v-body-dimension-label');
                                    var dimensionValue = tooltipDomNode.selectAll('.v-body-dimension-value');
                                    tooltipDomNode.append('div').text(measureLabel.text() + " : " + measureValue.text()).style({
                                        'font-weight': 'bold'
                                    });
                                    measureLabel.remove();
                                    measureValue.remove();
                                    tooltipDomNode.append('div').text(dimensionLabel.text() + " : " + dimensionValue.text()).style({
                                        'font-weight': 'bold'
                                    });
                                    dimensionLabel.remove();
                                    dimensionValue.remove();
                                }
                            },
                            title: {
                                visible: true,
                                text: selectedDCS + "[ " + attributeName + "]" + "(" + axis + ")"
                            },
                            dataset: oDataset
                        });
                        oLineSPCChart.setModel(oModel);
                        oLineSPCChart.addStyleClass("chartBackground");
                        var graPanel = new sap.ui.commons.Panel({
                            height: '200px'
                        });
                        graPanel.setTitle(new sap.ui.core.Title({
                            text: axis + "On::" + OperationValue + "::" + selectedDCS
                        }));
                        graPanel.addContent(oLineSPCChart);
                        serverResponseDT.setColSpan(10);
                        serverResponseDT.addContent(graPanel);
                        layout.createRow(serverResponseDT);
                    }
                }
            });
        }
        var processDataPrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                var printUnitNumber = unitNumberTF.getValue();
                if (printUnitNumber != "") {
                    var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                    sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                    winprint = window.open("about:blank");
                    winprint.document.write("<html>");
                    winprint.document.write("<head><style>Caption {text-align: left;}" + "tr,td{font-family:Arial;font-size:16px;},h3,p{font-family:Arial;font-size:16px;} @page { margin-top: 14px; font-size:16px ;} -webkit-transform: rotate(-90deg); -moz-transform:rotate(-90deg); filter:progid:DXImageTransform.Microsoft.BasicImage(rotation=3);</style>");
                    winprint.document.write("</head>");
                    winprint.document.write("<body>"); 
                    winprint.document.write('<input type="button" value="PRINT PAGE" onclick=" this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
                    winprint.document.write('<center><h2 style="font-family:Arial;">Process Set BMR Report</h2></center>');
                    winprint.document.write("<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr><td style='border : 2px solid black;padding: 5px;text-align: left;'><h3>Batch Number </td><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + BMR_UNIT_NUMBER + "<h3></td></tr></table><br>");
                    printTempData = "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h2>BATCH MANUFACTURING RECORD</h2><tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Product Name:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + batchManufacturingRecord[0].PartKey.PartName + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>Strength:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + "" + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>BMR NO:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + bmrItemName + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch Size in KG:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + finishedgoodrecord + " " + batchManufacturingRecord[0].PartKey.UOM + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Product Code::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + batchManufacturingRecord[0].PartKey.PartDescription + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch Size in Unit::</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + finishedgoodrecord + " " + batchManufacturingRecord[0].PartKey.UOM + "</td></tr>" + "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>Shelf Life:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + batchManufacturingRecord[0].PartKey.ExpirationDate + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Batch No:: </td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + printUnitNumber + "</td></tr>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>	Date Of Mfg:: </td>";
                    if (unitmfgdataformat != null && unitmfgdataformat != undefined) {
                        printTempData = printTempData + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + unitmfgdataformat + "</td></tr>";
                    } else {
                        printTempData = printTempData + "<td style='border : 2px solid black;padding: 5px;text-align: left;'> </td>";
                    }
                    "</table><br>";
                    //General Instractions Print
                    if (workInstructionAllObjects != null || workInstructionAllObjects != "") {
                        printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>";
                        for (var windex = 0; windex < workInstructionAllObjects.length; windex++) {
                            printTempData += "<tr><h2>" + workInstructionAllObjects[windex].panelTitle + "</h2><tr>" + "<tr><p style='font-family:Arial;white-space: pre;'><font size='4'>" + workInstructionAllObjects[windex].freeTextData + "</font></p></tr>";
                        }
                        printTempData += '</table><br>';
                    }
                    // Abbrevaition Data Print//
                    if (BMR_UNIT_NUMBER != "") {
                        printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h4>" + "Abbreviation:" + "</h4><tr>" + "<tr><th >S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Abbreviation Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Full Form</th>" + "</tr>";
                        for (var i = 0; i < abbreviationObjects.length; i++) {
                            var abbreviationData = abbreviationObjects[i].rows;
                        }
                        for (var i = 0; i < abbreviationData.length; i++) {
                            if (abbreviationData[i].AbbreviationName != null && abbreviationData[i].AbbreviationName != undefined) {
                                Abbreviation_Name = abbreviationData[i].AbbreviationName
                            } else {
                                Abbreviation_Name = "";
                            }
                            if (abbreviationData[i].AbbreviationDescription != null && abbreviationData[i].AbbreviationDescription != undefined) {
                                Abbreviation_Description = abbreviationData[i].AbbreviationDescription
                            } else {
                                Abbreviation_Description = "";
                            }
                            printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Abbreviation_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Abbreviation_Description) + '</td>' + '</tr>';
                        }
                        printTempData += '</table><br>';
                    }
                    // Recipes Data Print
                    if (BMR_UNIT_NUMBER != "") {
                        printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><h4>" + "Recipes::" + BMR_UNIT_NUMBER + "(" + "Bill Of Materials(Quantity/" + Quantity + "Kg)" + "</h4><tr>" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Item Code</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Ingredient Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>%w/%w</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Qty per Batch</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UOM per Batch</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Qty per Tablet</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>UOM per Tablet</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Pharma Clasfication</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Overage</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Specification</th>" + "</tr>";
                        if (workRecipesObjects != "") {
                            for (var i = 0; i < workRecipesObjects.length; i++) {
                                var recipesData = workRecipesObjects[i].rows;
                            }
                            for (var i = 0; i < recipesData.length; i++) {
                                if (recipesData[i].OverAge != null && recipesData[i].OverAge != undefined) {
                                    Over_Age = recipesData[i].OverAge
                                } else {
                                    Over_Age = "";
                                }
                                if (recipesData[i].PartKey.PartName != null && recipesData[i].PartKey.PartName != undefined) {
                                    Part_Name = recipesData[i].PartKey.PartName
                                } else {
                                    Part_Name = "";
                                }
                                if (recipesData[i].BomItemName != null && recipesData[i].BomItemName != undefined) {
                                    Bom_ItemName = recipesData[i].BomItemName
                                } else {
                                    Bom_ItemName = "";
                                }
                                if (recipesData[i].PlannedQty != null && recipesData[i].PlannedQty != undefined) {
                                    Planned_Qty = recipesData[i].PlannedQty
                                } else {
                                    Planned_Qty = "";
                                }
                                if (recipesData[i].BomKey.BatchQuantity != null && recipesData[i].BomKey.BatchQuantity != undefined) {
                                    Batch_Quantity = recipesData[i].BomKey.BatchQuantity
                                } else {
                                    Batch_Quantity = "";
                                }
                                if (recipesData[i].BomKey.UOM != null && recipesData[i].BomKey.UOM != undefined) {
                                    UOM_Data = recipesData[i].BomKey.UOM
                                } else {
                                    UOM_Data = "";
                                }
                                if (recipesData[i].BomKey.BatchSize != null && recipesData[i].BomKey.BatchSize != undefined) {
                                    Batch_Size = recipesData[i].BomKey.BatchSize
                                } else {
                                    Batch_Size = "";
                                }
                                if (recipesData[i].BomKey.BatchSizeUOM != null && recipesData[i].BomKey.BatchSizeUOM != undefined) {
                                    BatchSize_UOM = recipesData[i].BomKey.BatchSizeUOM
                                } else {
                                    BatchSize_UOM = "";
                                }
                                if (recipesData[i].Classification != null && recipesData[i].Classification != undefined) {
                                    ClassificationData = recipesData[i].Classification
                                } else {
                                    ClassificationData = "";
                                }
                                if (recipesData[i].PartKey.SpecificationName.SpecificationName != null && recipesData[i].PartKey.SpecificationName.SpecificationName != undefined) {
                                    SpecificationName_Data = recipesData[i].PartKey.SpecificationName.SpecificationName
                                } else {
                                    SpecificationName_Data = "";
                                }
                                printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Bom_ItemName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Planned_Qty) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_Quantity) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (UOM_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_Size) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (BatchSize_UOM) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (ClassificationData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Over_Age) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (SpecificationName_Data) + '</td>' + '</tr>';
                            }
                        }
                        printTempData += '</table><br>';
                    }
                  
                    if (BMR_UNIT_NUMBER != "") {
                        printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><h4>" + "Weighing And Dispensing:" + BMR_UNIT_NUMBER + "</h4><tr>" + "<tr><th >S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Receiving Batch Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Planned Order Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>IngredientName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>RecommendedWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ActualWeight</th>" +
                            "<th style='border : 2px solid black;padding: 5px;text-align: left;'>GrossWeight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Tare Weight</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" +
                            "</tr>";
                        for (var i = 0; i < weighingObjects.length; i++) {
                            rowData = weighingObjects[i].rows;
                        }
                        for (var i = 0; i < rowData.length; i++) {
                            if (rowData[i].BatchNo != null && rowData[i].BatchNo != undefined) {
                                Batch_No = rowData[i].BatchNo
                            } else {
                                Batch_No = "";
                            }
                            if (rowData[i].ReceivingBatchNumber != null && rowData[i].ReceivingBatchNumber != undefined) {
                                Receiving_BatchNumber = rowData[i].ReceivingBatchNumber
                            } else {
                                Receiving_BatchNumber = "";
                            }
                            if (rowData[i].PlanOrder != null && rowData[i].PlanOrder != undefined) {
                                Plan_Order = rowData[i].PlanOrder
                            } else {
                                Plan_Order = "";
                            }
                            if (rowData[i].IngredientName != null && rowData[i].IngredientName != undefined) {
                                Ingredient_Name = rowData[i].IngredientName
                            } else {
                                Ingredient_Name = "";
                            }
                            if (rowData[i].RecommendedWeight != null && rowData[i].RecommendedWeight != undefined) {
                                Recommended_Weight = rowData[i].RecommendedWeight
                            } else {
                                Recommended_Weight = "";
                            }
                            if (rowData[i].ActualWeight != null && rowData[i].ActualWeight != undefined) {
                                Actual_Weight = rowData[i].ActualWeight
                            } else {
                                Actual_Weight = "";
                            }
                            if (rowData[i].GrossWeight != null && rowData[i].GrossWeight != undefined) {
                                Gross_Weight = rowData[i].GrossWeight
                            } else {
                                Gross_Weight = "";
                            }
                            if (rowData[i].TareWeight != null && rowData[i].TareWeight != undefined) {
                                Tare_Weight = rowData[i].TareWeight
                            } else {
                                Tare_Weight = "";
                            }
                            if (rowData[i].EquipmentName != null && rowData[i].EquipmentName != undefined) {
                                Equipment_Name = rowData[i].EquipmentName
                            } else {
                                Equipment_Name = "";
                            }
                            if (rowData[i].Status != null && rowData[i].Status != undefined) {
                                StatusData = rowData[i].Status
                            } else {
                                StatusData = "";
                            }
                            printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (rowData[i].PartKey.PartName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Batch_No) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Receiving_BatchNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Plan_Order) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Ingredient_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Recommended_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Actual_Weight) + '</td>' +
                                "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Gross_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Tare_Weight) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_Name) + '</td>' + "<td style='border : 1px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' +
                                '</tr>';
                        }
                        printTempData += '</table><br>';
                    }
                    //*********Start  Operation Print**************//*  
                    if (bmrObject != null) {
                        console.log('dcsAllObject--->', dcsAllObject);
                       
                        for (var lccIndex = 0; lccIndex < operationPrintObject.length; lccIndex++) {
                            var bmrOperationName = operationPrintObject[lccIndex].operationName;
                            printTempData += "<h3>***********************Operation::" + bmrOperationName + "---" + "Starts Here" + "*******************</h3>";
                            //---------------------------------------------------------------------------
                            if (operationPrintObject[lccIndex].dcsName1 != null && operationPrintObject[lccIndex].dcsName1 != "" || operationPrintObject[lccIndex].dcsName2 != null && operationPrintObject[lccIndex].dcsName2 != "") {
                                var dcsFlag1 = true;
                                var dcsFlag2 = true;
                                for (var dcsIndex = 0; dcsIndex < dcsAllObject.length; dcsIndex++) {
                                    if ("dcs1" == dcsAllObject[dcsIndex].checkDcsName) {
                                        if (operationPrintObject[lccIndex].operationName == dcsAllObject[dcsIndex].DcsOperationName) {
                                            if (operationPrintObject[lccIndex].dcsName1 == dcsAllObject[dcsIndex].Name) {
                                                if (dcsFlag1) {
                                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><h4>DataCollection Set - 1</h4></tr>";
                                                    dcsFlag1 = false;
                                                }
                                                var currentRow = dcsAllObject[dcsIndex].Column;
                                                var row = dcsAllObject[dcsIndex].Rows;
                                            
                                                printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%'>" + "<tr><td colspan='7' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + "DCS Collected At:" + operationPrintObject[lccIndex].operationName + "::" + dcsAllObject[dcsIndex].Name + "</h4></td></tr>";
                                                for (i = 0; i < currentRow.length; i++) {
                                                    if (currentRow[i].ModifiedAttributeName != null && currentRow[i].ModifiedAttributeName != undefined) {
                                                        Modified_AttributeName = currentRow[i].ModifiedAttributeName
                                                    } else {
                                                        Modified_AttributeName = "";
                                                    }
                                                    printTempData += "<th style='border : 2px solid black;' width='8%'>" + Modified_AttributeName + "</th>";
                                                }
                                                printTempData += "<tr>";
                                                for (i = 0; i < currentRow.length; i++) {
                                                    printTempData += "<td ><table style='border : 1px solid black;' width='100%'><th>";
                                                    for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
                                                        if (row[checkIndex][currentRow[i].AttributeName] != null && row[checkIndex][currentRow[i].AttributeName] != undefined) {
                                                            Attribute_Name = row[checkIndex][currentRow[i].AttributeName]
                                                        } else {
                                                            Attribute_Name = "";
                                                        }
                                                        printTempData += "<tr ><td style='border : 1px solid black;' width='100%'>" + (Attribute_Name) + "</td></tr>";
                                                    }
                                                    printTempData += "</th></table></td>";
                                                }
                                                printTempData += "</tr>";
                                                printTempData += "</tr>";
                                                printTempData += "</table>";
                                            }
                                        }
                                        printTempData += '</table>';
                                    }
                                    if ("dcs2" == dcsAllObject[dcsIndex].checkDcsName) {
                                        if (operationPrintObject[lccIndex].operationName == dcsAllObject[dcsIndex].DcsOperationName) {
                                            if (operationPrintObject[lccIndex].dcsName2 == dcsAllObject[dcsIndex].Name) {
                                                if (dcsFlag2) {
                                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><h4>DataCollection Set - 2</h4></tr>";
                                                    dcsFlag2 = false;
                                                }
                                                var currentRow = dcsAllObject[dcsIndex].Column;
                                                var row = dcsAllObject[dcsIndex].Rows;
                                               
                                                printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%'> " + "<tr><td colspan='30' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + "DCS Collected At:" + operationPrintObject[lccIndex].operationName + "::" + dcsAllObject[dcsIndex].Name + "</h4></td></tr>";
                                                for (i = 0; i < currentRow.length; i++) {
                                                    if (currentRow[i].ModifiedAttributeName != null && currentRow[i].ModifiedAttributeName != undefined) {
                                                        Modified_AttributeName = currentRow[i].ModifiedAttributeName
                                                    } else {
                                                        Modified_AttributeName = "";
                                                    }
                                                    printTempData += "<th style='border : 2px solid black;' width='8%'>" + Modified_AttributeName + "</th>";
                                                }
                                                printTempData += "<tr>";
                                                for (i = 0; i < currentRow.length; i++) {
                                                    printTempData += "<td ><table style='border : 1px solid black;' width='100%'><th>";
                                                    for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
                                                        if (row[checkIndex][currentRow[i].AttributeName] != null && row[checkIndex][currentRow[i].AttributeName] != undefined) {
                                                            Attribute_Name = row[checkIndex][currentRow[i].AttributeName]
                                                        } else {
                                                            Attribute_Name = "";
                                                        }
                                                        printTempData += "<tr ><td style='border : 1px solid black;' width='100%'>" + (Attribute_Name) + "</td></tr>";
                                                    }
                                                    printTempData += "</th></table></td>";
                                                }
                                                printTempData += "</tr>";
                                                printTempData += "</tr>";
                                                printTempData += "</table>";
                                            }
                                        }
                                        printTempData += '</table>';
                                    }
                                }

                                //-------------------------------------------------------------------------------
                                var deviationFlag1 = true;
                                var deviationFlag2 = true;
                                for (var deviationIndex = 0; deviationIndex < deviationAllObject.length; deviationIndex++) {
                                    if ("dcs1" == deviationAllObject[deviationIndex].CheckDeviation) {
                                        if (operationPrintObject[lccIndex].operationName == deviationAllObject[deviationIndex].DeviationOperationValue) {
                                            if (operationPrintObject[lccIndex].dcsName1 == deviationAllObject[deviationIndex].DeviationName) {
                                                if (deviationFlag1) {
                                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><h3>Deviation - 1</h3></tr>";
                                                    deviationFlag1 = false;
                                                }
                                                var deviationRow = deviationAllObject[deviationIndex].DeviationRows;
                                                printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'>" + "<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + "Deviation::" + deviationAllObject[deviationIndex].DeviationOperationValue + "::" + deviationAllObject[deviationIndex].DeviationName + "</h4></td></tr>";;
                                                printTempData += "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Deviation Status</th></tr>";
                                                for (var i = 0; i < deviationRow.length; i++) {
                                                    if (deviationRow[i].DataSource != null && deviationRow[i].DataSource != undefined) {
                                                        Data_Source = deviationRow[i].DataSource
                                                    } else {
                                                        Data_Source = "";
                                                    }
                                                    if (deviationRow[i].DataSourceName != null && deviationRow[i].DataSourceName != undefined) {
                                                        DataSource_Name = deviationRow[i].DataSourceName
                                                    } else {
                                                        DataSource_Name = "";
                                                    }
                                                    if (deviationRow[i].OpenedAt != null && deviationRow[i].OpenedAt != undefined) {
                                                        Opened_At = deviationRow[i].OpenedAt
                                                    } else {
                                                        Opened_At = "";
                                                    }
                                                    if (deviationRow[i].ClosedAt != null && deviationRow[i].ClosedAt != undefined) {
                                                        Closed_At = deviationRow[i].ClosedAt
                                                    } else {
                                                        Closed_At = "";
                                                    }
                                                    if (deviationRow[i].Status != null && deviationRow[i].Status != undefined) {
                                                        StatusData = deviationRow[i].Status
                                                    } else {
                                                        StatusData = "";
                                                    }
                                                    
                                                    if ("OpenedContextObj" in deviationRow[i]) var Open_EmployeeName = deviationRow[i].OpenedContextObj.EmployeeName;
                                                    else var Open_EmployeeName = "";
                                                    if ("ClosedContextObj" in deviationRow[i]) var Closed_EmployeeName = deviationRow[i].ClosedContextObj.EmployeeName;
                                                    else var Closed_EmployeeName = "";
                                                    printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (deviationRow[i].UnitObj.UnitNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Data_Source) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DataSource_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Opened_At) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Open_EmployeeName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Closed_At) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Closed_EmployeeName) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + '</tr>';
                                                }
                                                printTempData += "</table>";
                                                printTempData += "</table>";
                                            }
                                        }
                                        printTempData += '</table>';
                                    }
                                    if ("dcs2" == deviationAllObject[deviationIndex].CheckDeviation) {
                                        if (operationPrintObject[lccIndex].operationName == deviationAllObject[deviationIndex].DeviationOperationValue) {
                                            if (operationPrintObject[lccIndex].dcsName2 == deviationAllObject[deviationIndex].DeviationName) {
                                                if (deviationFlag2) {
                                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><h3>Deviation - 2</h3></tr>";
                                                    deviationFlag2 = false;
                                                }
                                                var deviationRow1 = deviationAllObject[deviationIndex].DeviationRows;
                                                printTempData += "<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" + "<tr><td colspan='auto' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + " Deviation::" + deviationAllObject[deviationIndex].DeviationOperationValue + "::" + deviationAllObject[deviationIndex].DeviationName + "</h4></td></tr>";
                                                printTempData += "<th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Number</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Source Name</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" +
                                                    "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" +
                                                    "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Deviation Status</th>";
                                                for (var i = 0; i < deviationRow1.length; i++) {
                                                    if (deviationRow1[i].DataSource != null && deviationRow1[i].DataSource != undefined) {
                                                        Data_Source = deviationRow1[i].DataSource
                                                    } else {
                                                        Data_Source = "";
                                                    }
                                                    if (deviationRow1[i].DataSourceName != null && deviationRow1[i].DataSourceName != undefined) {
                                                        DataSource_Name = deviationRow1[i].DataSourceName
                                                    } else {
                                                        DataSource_Name = "";
                                                    }
                                                    if (deviationRow1[i].OpenedAt != null && deviationRow1[i].OpenedAt != undefined) {
                                                        Opened_At = deviationRow1[i].OpenedAt
                                                    } else {
                                                        Opened_At = "";
                                                    }
                                                    if (deviationRow1[i].ClosedAt != null && deviationRow1[i].ClosedAt != undefined) {
                                                        Closed_At = deviationRow1[i].ClosedAt
                                                    } else {
                                                        Closed_At = "";
                                                    }
                                                    if (deviationRow1[i].Status != null && deviationRow1[i].Status != undefined) {
                                                        StatusData = deviationRow1[i].Status
                                                    } else {
                                                        StatusData = "";
                                                    }
                                                    printTempData += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (i + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (deviationRow1[i].UnitObj.UnitNumber) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Data_Source) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (DataSource_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Opened_At) + '</td>' +
                                                        "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Closed_At) + '</td>' +
                                                        "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + '</tr>';
                                                }
                                                printTempData += "</table>";
                                                printTempData += "</table>";
                                            }
                                        }
                                        printTempData += '</table>';
                                    }
                                }
                            }
                            //---------------------------------------------------------------------------
                            var LCCArray = [];
                            if (bmrObject[lccIndex].LCC1 != null && bmrObject[lccIndex].LCC1 != "") {
                                LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC1;
                            }
                            if (bmrObject[lccIndex].LCC2 != null && bmrObject[lccIndex].LCC2 != "") {
                                LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC2;
                            }
                            if (bmrObject[lccIndex].LCC3 != null && bmrObject[lccIndex].LCC3 != "") {
                                LCCArray[LCCArray.length] = bmrObject[lccIndex].LCC3;
                            }
                            if (LCCArray.length > 0) {
                                function lccDataToLayout(data) {
                                    if (lccflag1) {
                                        printTempData += "<tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + data.StartTimeStamp + "</td></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + data.FinishTimeStamp + "</td></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" + "</tr>";
                                        printTempData += "<tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + data.CreatedBy + "</td></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + data.CreatedBy + "</td></th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + data.CreatedTimeStamp + "</td></th>" + "</tr>";
                                        printTempData += "<tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Parameter</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>EquipmentID</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observations</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Capacity</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Area</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Remarks</th>" +
                                            "</tr>";
                                        lccflag1 = false;
                                    }
                                    if (data.EquipmentID != null && data.EquipmentID != undefined) {
                                        Equipment_ID = data.EquipmentID
                                    } else {
                                        Equipment_ID = '';
                                    }
                                    if (data.Observations != null && data.Observations != undefined) {
                                        Observations_Data = data.Observations;
                                    } else {
                                        Observations_Data = '';
                                    }
                                    if (data.Capacity != null && data.Capacity != undefined) {
                                        Capacity_Data = data.Capacity;
                                    } else {
                                        Capacity_Data = '';
                                    }
                                    if (data.Area != null && data.Area != undefined) {
                                        Area_Data = data.Area;
                                    } else {
                                        Area_Data = '';
                                    }
                                    if (data.Remarks != null && data.Remarks != undefined) {
                                        Remarks_Data = data.Remarks;
                                    } else {
                                        Remarks_Data = '';
                                    }
                                    printTempData += "<tr>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.Parameter) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Equipment_ID) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Observations_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Capacity_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Area_Data) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Remarks_Data) + '</td>' + '</tr>';
                                }
                                var lccPrintData = operationPrintObject[lccIndex].data;
                                var tempLccName = "";
                                lccflag1 = true;
                                if (lccPrintData != "") {
                                    tempLccName = lccPrintData[0].LccName;
                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<h4><tr><td colspan='6' style='border : 2px solid black;padding: 5px;text-align: left;'>" + BMR_UNIT_NUMBER + "_LCC_" + lccPrintData[0].LccName + "</td></tr><h4>";
                                    for (var i = 0; i < lccPrintData.length; i++) {
                                        if (tempLccName == lccPrintData[i].LccName) {
                                            lccDataToLayout(lccPrintData[i]);
                                        } else {
                                            lccflag1 = true;
                                            printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<h4><tr><td colspan='6' style='border : 2px solid black;padding: 5px;text-align: left;'>" + BMR_UNIT_NUMBER + "_LCC_" + lccPrintData[i].LccName + "</td></tr></h4>";
                                            lccDataToLayout(lccPrintData[i]);
                                            tempLccName = lccPrintData[i].LccName;
                                        }
                                    }
                                    printTempData += '</table><br>';
                                    printTempData += "</table><br>";
                                    printTempData += "</table><br>";
                                }
                            }
                            //---------------------------------------------------------------------------
                            //---------------------------------------------------------------------------
                            var YCRArray = [];
                            if (bmrObject[lccIndex].YCR1 != null && bmrObject[lccIndex].YCR1 != "") {
                                YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR1;
                            }
                            if (bmrObject[lccIndex].YCR2 != null && bmrObject[lccIndex].YCR2 != "") {
                                YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR2;
                            }
                            if (bmrObject[lccIndex].YCR3 != null && bmrObject[lccIndex].YCR3 != "") {
                                YCRArray[YCRArray.length] = bmrObject[lccIndex].YCR3;
                            }

                            function ycrDataToLayout(data) {
                                if (data.Key == 'HeaderText') {
                                    if (data.Value != null) printTempData += "<tr><td><p> " + data.Value + " </p></td></tr>";
                                } else {
                                    if (flag2) {
                                        printTempData += "<tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Process</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date</th>" + "</tr>";
                                        flag2 = false;
                                    }
                                    printTempData += "<tr>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.Key) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.Value) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.StartTimeStamp) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.FinishTimeStamp) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CreatedBy) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CheckedBy) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CreatedTimeStamp) + '</td>' + '</tr>';
                                }
                            }
                            var ycrPrintData = operationPrintObject[lccIndex].ycrData;
                            if (YCRArray.length > 0) {
                                tempYcrName = "";
                                tempSetName = "";
                                flag2 = true;
                                if (ycrPrintData.length > 0) {
                                    tempYcrName = ycrPrintData[0].YcrName;
                                    tempSetName = ycrPrintData[0].SetName;
                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + BMR_UNIT_NUMBER + "_YCR_" + ycrPrintData[0].YcrName + "/" + ycrPrintData[0].SetName + "</h4></td></tr>";
                                    for (var i = 0; i < ycrPrintData.length; i++) {
                                        if (tempYcrName == ycrPrintData[i].YcrName) {
                                            if (tempSetName == ycrPrintData[i].SetName) {
                                                ycrDataToLayout(ycrPrintData[i]);
                                            } else {
                                                flag2 = true;
                                                printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>" + BMR_UNIT_NUMBER + "_YCR_" + ycrPrintData[i].YcrName + "/" + ycrPrintData[i].SetName + "</h4></td></tr>";
                                                ycrDataToLayout(ycrPrintData[i]);
                                                tempSetName = ycrPrintData[i].SetName;
                                            }
                                        } else {
                                            flag2 = true;
                                            printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'>" + BMR_UNIT_NUMBER + "_YCR_" + ycrPrintData[i].YcrName + "/" + ycrPrintData[i].SetName + "</h4></td></tr>";
                                            ycrDataToLayout(ycrPrintData[i]);
                                            tempYcrName = ycrPrintData[i].YcrName;;
                                            tempSetName = ycrPrintData[i].SetName;
                                        }
                                    }
                                    printTempData += '</table><br>';
                                    printTempData += "</table><br>";
                                    printTempData += "</table><br>";
                                }
                            }
                            //---------------------------------------------------------------------------			
                            var PDSArray = [];
                            if (bmrObject[lccIndex].PDS1 != null && bmrObject[lccIndex].PDS1 != "") {
                                PDSArray[PDSArray.length] = bmrObject[lccIndex].PDS1;
                            }
                            if (bmrObject[lccIndex].PDS2 != null && bmrObject[lccIndex].PDS2 != "") {
                                PDSArray[PDSArray.length] = bmrObject[lccIndex].PDS2;
                            }
                            if (bmrObject[lccIndex].PDS3 != null && bmrObject[lccIndex].PDS3 != "") {
                                PDSArray[PDSArray.length] = bmrObject[lccIndex].PDS3;
                            }
                            if (PDSArray.length > 0) {
                                var tempPdsName = "";
                                var tempSetName = "";
                                flagPds = true;

                                function pdsDataToLayout(data) {
                                    if (data.Key == 'HeaderText') {
                                        if (data.Value != null) printTempData += "<tr><td><p> " + data.Value + " </p></td></tr>";
                                    } else {
                                        if (flagPds) {
                                            printTempData += "<tr>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Process</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Observation</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>StartTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>FinishTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>DoneBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckedBy</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Date</th>" + "</tr>";
                                            flagPds = false;
                                        }
                                        printTempData += "<tr>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.Key) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.Value) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.StartTimeStamp) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.FinishTimeStamp) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CreatedBy) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CheckedBy) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (data.CreatedTimeStamp) + '</td>' + '</tr>';
                                    }
                                }
                                var pdsPrintData = operationPrintObject[lccIndex].pdsData;
                                if (pdsPrintData.length > 0) {
                                    tempPdsName = pdsPrintData[0].PdsName;
                                    tempSetName = pdsPrintData[0].SetName;
                                    printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 2px solid black;padding: 5px;text-align: left;'><h4>" + BMR_UNIT_NUMBER + "_PDS_" + pdsPrintData[0].PdsName + "/" + pdsPrintData[0].SetName + "</h4></td></tr>";
                                    for (var i = 0; i < pdsPrintData.length; i++) {
                                        if (tempPdsName == pdsPrintData[i].PdsName) {
                                            if (tempSetName == pdsPrintData[i].SetName) {
                                                pdsDataToLayout(pdsPrintData[i]);
                                            } else {
                                                flagPds = true;
                                                printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>" + BMR_UNIT_NUMBER + "_PDS_" + pdsPrintData[i].PdsName + "/" + pdsPrintData[i].SetName + "</h4></td></tr>";
                                                pdsDataToLayout(pdsPrintData[i]);
                                                tempSetName = pdsPrintData[i].SetName;
                                            }
                                        } else {
                                            flagPds = true;
                                            printTempData += "<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" + "<tr><td colspan='7' style='border : 1px solid black;padding: 5px;text-align: left;'><h4>" + BMR_UNIT_NUMBER + "_PDS_" + pdsPrintData[i].PdsName + "/" + pdsPrintData[i].SetName + "</h4></td></tr>";
                                            pdsDataToLayout(pdsPrintData[i]);
                                            tempPdsName = pdsPrintData[i].PdsName;;
                                            tempSetName = pdsPrintData[i].SetName;
                                        }
                                    }
                                    printTempData += '</table><br>';
                                    printTempData += "</table><br>";
                                    printTempData += "</table><br>";
                                }
                            }
                        }
                    }
                    winprint.document.write(printTempData);
                    winprint.document.write('</body>');
                    winprint.document.write("</html>");
                    winprint.window.stop();
                }
            }
        });
        layout.createRow(unitNumberLabel, unitNumberTF, unitNumberBtn, processDataPrintButton);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(serverResponse);
        layout.createRow(serverResponseMLC);
        return layout;
    }
});