var Unit_Start_Allowed_Before_Part_Issue = false;
var UNIT_STATUS_PROJECTION = {
    CurrentOperationName: true,
    QtyCreated: true,
    QtyStarted: true,
    WorkFlowName: true,
    UnitStatusKey: true,
    Status: true,
    CreationTime: true,
    UnitKey: {
        UnitNumber: true,
        UnitKey: true,
        PartKey: true,
        OrderItemObj: {
            OrderItemNumber: true,
            BomKey: true,
            OrderKey: {
                OrderNumber: true,
                ERPOrderNumber: true,
                PlannedCompletionDate: true
            }
        }
    },
    Transactions: {
        EmployeeId: true,
    }
};
var UNIT_HISTORY_PROJECTION = {
    UnitKey: {
        UnitNumber: true
    },
    CurrentOperationName: true,
    QtyCreated: true,
    QtyStarted: true,
    QtyCompleted: true,
    WorkFlowName: true,
    UnitHistoryKey: true,
    Status: true,
    ESignature: true,
    CreationTime: true,
    Transactions: {
        EmployeeId: true,
        EquipmentName: true,
        ProductionLine: true
    }
};
var shopfloorEntityType = null;
sap.ui.jsview("com.atachi.base.shopfloor.shopfloor_main", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.shopfloor_main";
    },
    createContent: function(oController) {
        console.log('Current Screen: shopfloor_main');
        var shopfloorTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var shopfloorTreeLayout = new sap.ui.layout.VerticalLayout({
            width: "195px"
        });
        var shopfloorTree = new sap.ui.commons.Tree({});
        shopfloorTree.setShowHeader(false);
        shopfloorTree.setWidth("190px");
        shopfloorTree.setShowHeaderIcons(true);
        shopfloorTree.setShowHorizontalScrollbar(false);
        shopfloorTree.destroyNodes();
        var shopfloorTreePanel = new sap.ui.commons.Panel();
        shopfloorTreePanel.setTitle(new sap.ui.core.Title({
            text: "Shopfloor Objects"
        }));
        var shopfloorNodeArray = [];
        var viewData = {};
        viewData.EntityName = "ConfigurationAttributes";
        viewData.Condition = [{
            ColumnName: "EntityType",
            Value: 'Industry'
        }, {
            ColumnName: "Multiplicity",
            Value: "[1..*]"
        }];
        viewData.Projection = {
            AttributeName: true
        };
        viewData.OrderBy = [{
            ColumnName: "AttributeName",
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
                console.log("Ramesh", data);
                if (data != null && data.length > 0) {
                    var entityTypeList = data;
                    if (entityTypeList != null && entityTypeList.length > 0) {
                        for (var index = 0; entityTypeList.length > index; index++) {
                            var node = new sap.ui.commons.TreeNode({
                                text: entityTypeList[index].AttributeName,
                                expanded: true,
                                selected: exploreNodeView
                            });
                            var shopfloorModelValue = "baseshopModel" + entityTypeList[index].AttributeName + ">/shopfloorRows";
                            var shopfloorNameValue = "baseshopModel" + entityTypeList[index].AttributeName + ">AttributeValues";
                            var childNodesTemplate = new sap.ui.commons.TreeNode({
                                selected: childNodeView
                            });
                            childNodesTemplate.bindProperty("text", shopfloorNameValue);
                            childNodesTemplate.setExpanded(false);
                            node.bindAggregation("nodes", shopfloorModelValue, childNodesTemplate);
                            shopfloorTree.addNode(node);
                            shopfloorNodeArray[shopfloorNodeArray.length] = node;
                            shopfloorTree.collapseAll();
                            shopfloorTreeLayout.addContent(shopfloorTree);
                            shopfloorTreePanel.addContent(shopfloorTreeLayout);
                            shopfloorTreePanel.setHeight("500px");
                            shopfloorTreeCell.addContent(shopfloorTreePanel);
                        }
                    }
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
            },
        });
        var viewConfigData = {};
        viewConfigData.EntityName = "ConfigurationAttributes";
        viewConfigData.Condition = [{
            ColumnName: "EntityType",
            Value: 'ApplicationUser'
        }, {
            ColumnName: "AttributeName",
            Value: "Favourite"
        }];
        viewConfigData.Projection = {
            AttributeName: true
        };
        viewConfigData.OrderBy = [{
            ColumnName: "AttributeName",
            Desc: false
        }];
        viewConfigData.schemaName = schemaPackName;
        viewConfigData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewConfigData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                if (data != null && data.length > 0) {
                    var entityTypeList = data;
                    if (entityTypeList != null && entityTypeList.length > 0) {
                        for (var index = 0; entityTypeList.length > index; index++) {
                            var node = new sap.ui.commons.TreeNode({
                                text: entityTypeList[index].AttributeName,
                                expanded: true,
                                selected: exploreNodeView
                            });
                            var shopfloorModelValue = "baseshopModel" + entityTypeList[index].AttributeName + ">/shopfloorRows";
                            var shopfloorNameValue = "baseshopModel" + entityTypeList[index].AttributeName + ">AttributeValues";
                            var childNodesTemplate = new sap.ui.commons.TreeNode({
                                selected: childNodeView
                            });
                            childNodesTemplate.bindProperty("text", shopfloorNameValue);
                            childNodesTemplate.setExpanded(false);
                            node.bindAggregation("nodes", shopfloorModelValue, childNodesTemplate);
                            shopfloorTree.addNode(node);
                            shopfloorNodeArray[shopfloorNodeArray.length] = node;
                            shopfloorTree.collapseAll();
                            shopfloorTreeLayout.addContent(shopfloorTree);
                            shopfloorTreePanel.addContent(shopfloorTreeLayout);
                            shopfloorTreePanel.setHeight("500px");
                            shopfloorTreeCell.addContent(shopfloorTreePanel);
                        }
                    }
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
            },
        });
        // Added for start operation -- start
        function loadShopFloor() {
            console.log('Inside loadShopFloor ', ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName);
            var viewSFData = {};
            viewSFData.EntityName = "ConfigurationValues";
            viewSFData.Match = {
                EntityName: ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
            };
            viewSFData.Projection = {
                EntityName: true,
                AttributeValues: true,
                ConfigurationAttribute: {
                    AttributeName: true
                }
            };
            viewSFData.schemaName = schemaPackName;
            viewSFData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewSFData),
                dataType: "json",
                success: function(spItems) {
                    console.log("Shop floor Items 1231=", spItems);
                    for (var i = 0; i < spItems.length; i++) {
                        var dataListStr = spItems[i].AttributeValues;
                        if (spItems[i].ConfigurationAttribute.AttributeName == "Unit_Start_Allowed_Before_Part_Issue") {
                            if (dataListStr == 'true') {
                                Unit_Start_Allowed_Before_Part_Issue = true;
                            }
                        }
                    }
                }
            });
        }
        //loadShopFloor();
        // Added for start operation -- end	
        function collapseOtherNodes(excludeNode) {
            for (var nodeIndex = 0; nodeIndex < shopfloorNodeArray.length; nodeIndex++) {
                if (shopfloorNodeArray[nodeIndex].getText() != excludeNode) {
                    shopfloorNodeArray[nodeIndex].destroyNodes();
                } else {
                    shopfloorNodeArray[nodeIndex].expand();
                }
            }
        }

        function childNodeView(oControlEvent) {
            console.log("shopfloorKeyGlobal-child" + shopfloorKeyGlobal);
            shopfloorKeyGlobal = oControlEvent.getSource().getText();
            var viewName = null;
            switch (shopfloorKeyGlobal) {
                case 'Bill Of Materials':
                    {
                        viewName = "billOfMaterial";
                        break;
                    }
                case 'BMR':
                    {
                        viewName = "BMR";
                        break;
                    }
                case 'BMR Editor':
                    {
                        viewName = "bmrEditor_modification";
                        break;
                    }
                case 'BMR Report':
                    {
                        viewName = "ProcessSetBMR2";
                        break;
                    }
                case 'BMR Summary':
                    {
                        viewName = "BmrYcrSummary";
                        break;
                    }
                case 'Box Contents':
                    {
                        viewName = "Box_Contents";
                        break;
                    }
                case 'Checklist':
                    {
                        viewName = "Checklist";
                        break;
                    }
                case 'Change Context':
                    {
                        viewName = "ChangeContext";
                        break;
                    }
                case 'Cockpit':
                    {
                        viewName = "Cockpit";
                        break;
                    }
                case 'Cockpit1':
                    {
                        viewName = "Cockpit1";
                        break;
                    }
                case 'Consumption':
                    {
                        viewName = "Consumption";
                        break;
                    }
                case 'Create Batch Lot':
                    {
                        viewName = "CreateBatchLot";
                        break;
                    }
                case 'Create MTS Batch Lot':
                    {
                        viewName = "CreateMTSBatchLot";
                        break;
                    }
                case 'Create MTS Unit':
                    {
                        viewName = "Unit_Creation";
                        break;
                    }
                case 'Create Plan Order':
                    {
                        viewName = "Create_PlanOrder";
                        break;
                    }
                case 'Create Work Order Lot':
                    {
                        viewName = "Create_WorkOrder";
                        break;
                    }
                case 'Create Work Plan Order':
                    {
                        viewName = "Create_PlanWorkOrder";
                        break;
                    }
                case 'Data Collection':
                    {
                        viewName = "Data_Collection";
                        break;
                    }
                case 'Detailed Summary':
                    {
                        viewName = "DetailedSummary";
                        break;
                    }
                case 'Deviation':
                    {
                        viewName = "Deviation";
                        break;
                    }
                case 'eBMR':
                    {
                        viewName = "eBMR";
                        break;
                    }
                case 'eDHR':
                    {
                        viewName = "eDHR";
                        break;
                    }
                case 'Equipment Maintenance Log':
                    {
                        viewName = "equipmentMaintenanceLog";
                        break;
                    }
                case 'Equipment Log History':
                    {
                        viewName = "EquipmentLogHistory";
                        break;
                    }
                case 'Finished Goods Sampling':
                    {
                        viewName = "FinishedGoodsSampling";
                        break;
                    }
                case 'Finished Material Master Storage':
                    {
                        viewName = "FinishedMaterialMasterStorage";
                        break;
                    }
                case 'Finished Weighing and Dispensing':
                    {
                        viewName = "FinishedWeighingandDispensing";
                        break;
                    }
                case 'Genealogy':
                    {
                        viewName = "Genealogy";
                        break;
                    }
                case 'Label':
                    {
                        viewName = "Label";
                        break;
                    }
                case 'Lot History':
                    {
                        viewName = "Lot_History";
                        break;
                    }
                case 'Lot Loss/Gain':
                    {
                        viewName = "Lot_LossGainDetails";
                        break;
                    }
                case 'Lot Merging':
                    {
                        viewName = "lotMerging";
                        break;
                    }
                case 'Lot Splits':
                    {
                        viewName = "LotSplit";
                        break;
                    }
                case 'Manufacturing Order':
                    {
                        viewName = "Manufacturingorder";
                        break;
                    }
                case 'Material Master Storage':
                    {
                        viewName = "MaterialMasterStorage";
                        break;
                    }
                case 'Material Receiving':
                    {
                        viewName = "materialReceiving";
                        break;
                    }
                case 'Material Summary':
                    {
                        viewName = "Material_Summary";
                        break;
                    }
                case 'NCR':
                    {
                        viewName = "NCR";
                        break;
                    }
                case 'Non Std Transactions':
                    {
                        viewName = "Non_Std_Transactions";
                        break;
                    }
                case 'Packing Material Receiving':
                    {
                        viewName = "PackingmaterialReceiving";
                        break;
                    }
                case 'PM Reserved and Issued':
                    {
                        viewName = "Pbom RM Reserved and Issued";
                        break;
                    }
                case 'Plan History':
                    {
                        viewName = "PlanHistory";
                        break;
                    }
                case 'Process BMR':
                    {
                        viewName = "ProcessBMR1";
                        break;
                    }
                case 'Receiving Material Sampling':
                    {
                        viewName = "ReceivingMaterialSampling";
                        break;
                    }
                case 'RM Reserved and Issued':
                    {
                        viewName = "RM Reserved and Issued";
                        break;
                    }
                case 'Std Transactions':
                    {
                        viewName = "Standard_Transactions";
                        break;
                    }
                case 'Stock':
                    {
                        viewName = "Stock";
                        break;
                    }
                case 'Unit History':
                    {
                        viewName = "Unit_History";
                        break;
                    }
                case 'Weighing and Dispensing':
                    {
                        viewName = "Weighing and Dispensing";
                        break;
                    }
                case 'WIP':
                    {
                        viewName = "Wip";
                        break;
                    }
                case 'Work Order History':
                    {
                        viewName = "WorkOrder_History";
                        break;
                    }
                case 'Consumption_Batch':
                    {
                        viewName = "ConsumptionBatch";
                        break;
                    }
                case 'Material Reservation Summary':
                    {
                        viewName = "MaterialReservationSummary";
                        break;
                    }
                case 'Consumption_Packing':
                    {
                        viewName = "ConsumptionPacking";
                        break;
                    }
                case 'Furnace Temperature':
                    {
      	    	  		var htmlObj = new sap.ui.core.HTML({
      						content : '<div>'
      								+ '<object width="1050px" height="620px" type="text/html" data="com/atachi/base/shopfloor/FurnaceTemp.html" name="editorHTML">'
      								+ '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
      								+ '</object>' + '</div>'
      					});
      		    	  viewObject = createPanelForHTML(shopfloorEntityType, htmlObj)
      							
      		    	  viewName = "FurnaceTemperature";
      		    	  break;

                    }
                case 'Manage SOP':
                    {
                        viewName = "Attachment";
                        break;
                    }
                case 'Equipment Defect Log':
                    {
                        viewName = "EquipmentDefectsLog";
                        break;
                    }
                case 'Equipment Defect Close':
                    {
                        viewName = "EquipmentDefectsClose";
                        break;
                    }
                case 'Equipment Defect Log Details':
                    {
                        viewName = "EquipmentDefectsLogDetails";
                        break;
                    }
                case 'Equipment Defects Summary':
                    {
                        viewName = "EquipmentDefectsSummary";
                        break;
                    }
                case 'Equipment Defect Log Test':
                    {
                        viewName = "EquipmentDefectsLogTest";
                        break;
                    }
                case 'Equipment Defect Log Test2':
                    {
                        viewName = "EquipmentDefectsLogTest2";
                        break;
                    }
                case 'Asset Management':
                    {
                        viewName = "Assetmgnt";
                        break;
                    }
                case 'Mold Inventory':
                    {
                        viewName = "MoldInventory";
                        break;
                    }
                case 'Mold Assign/Replace':
                    {
                        viewName = "Assetmgnt_Form";
                        break;
                    }
                case 'Mold History':
                    {
                        viewName = "Mold_History";
                        break;
                    }
                case 'Mold Store':
                    {
                        viewName = "Mold_Issue";
                        break;
                    }
                case 'Mold Repair':
                    {
                        viewName = "Mold_Repair";
                        break;
                    }
                case 'Mold Usage Time':
                    {
                        viewName = "Mold_UsageTime";
                        break;
                    }
                case 'Mold Context':
                    {
                        viewName = "Mold_Context";
                        break;
                    }
                case 'Multiple Equipments Defects Log':
                    {
                        viewName = "MultipleEquipmentsDefectsLog";
                        break;
                    }
                case 'Context Wise Equipments Defects':
                    {
                        viewName = "ContextWiseEquipmentsDefects";
                        break;
                    }
                case 'Mold Repair Count':
                    {
                        viewName = "Mold_RepairCount";
                        break;
                    }
                case 'Mold MostExpensive/Fragile Section':
                    {
                        viewName = "Mold_MostExpensiveFragileSection";
                        break;
                    }
                case 'Mold Assign':
                    {
                        viewName = "MoldAssign";
                        break;
                    }
                case 'Mold Store Inventory':
                    {
                        viewName = "MoldStoreInventory";
                        break;
                    }
                case 'Multiple Selection':
                    {
                        viewName = "MultipleSelectionLOT";
                        break;
                    }
                case 'DB Schema':
                    {
                        viewName = "DBSchema";
                        break;
                    }
                case 'Timesheet History':
                    {
                        viewName = "Timesheethistory";
                        break;
                    }
                case 'Timesheet Invoice':
                    {
                        viewName = "TimesheetInvoice";
                        break;
                    }
                case 'Time Sheet':
                    {
                        viewName = "TimeSheetEntry";
                        break;
                    }
                case 'Timesheet Approve':
                    {
                        viewName = "timesheet2";
                        break;
                    }
                case 'OEE':
                    {
                        viewName = "Equipments_OEE";
                        break;
                    }
                case 'Process BMRQC':
                    {
                        viewName = "ProcessBMR1QC";
                        break;
                    }
                case 'Process BMRQC History':
                    {
                        viewName = "ProcessBMRQCHistory";
                        break;
                    }
                case 'Change Context QC':
                    {
                        viewName = "contextQC";
                        break;
                    }
                case 'Energy Management':
                    {
                        viewName = "EnergyManagement";
                        break;
                    }
                case 'Sensor Data Collection':
                    {
                        viewName = "Sensorcollection";
                        break;
                    }
                case 'Sensor Data History':
                    {
                        viewName = "SensorDataHistory";
                        break;
                    }
                case 'Equipments Yield':
                    {
                        viewName = "EquipmentsYield";
                        break;
                    }
                case 'Equipments Report':
                    {
                        viewName = "EquipmentReport";
                        break;
                    }
               case 'HSMG Tag Data':
               		{
  		    	  		viewName = "HSMGTagData";
  		    	  		break;
               		}
  		      case 'FBP Tag Data':
  		      		{
  		    	  		viewName = "FBPTagData";
  		    	  		break;
  		      		}
  		      case 'SKP PLC Report':
  		      		{
  		    	  		viewName	= "SKP_TagValuesReport";
  		    	  		break;
  		      		}
  		      case 'SKP PLC Data':
  		      		{
  		    	  		viewName = "SKPharmaTagData";
  		    	  		break;
  		      		}
  		      case 'Purdue':
	      		{
	    	  		viewName = "PurdueEquipmentMaintenance";
	    	  		break;
	      		}
	      	  case 'Bottle Breakage': {
					viewName = "Bottle Breakage";
					break;
				}
		      case 'Bottle Inspection Report': {
					viewName = "Bottle Inspection Report";
					break;
				}
	      		
                default:
                    break;
            }
            
            if(viewName == 'FurnaceTemperature'){
          	  setLayoutChildTree(viewObject);
      	      collapseOtherNodes(shopfloorEntityType);
          	  
            }else{
          	  var panelObj = createPanelAndView(shopfloorEntityType + " Add or Remove ","com.atachi.base.shopfloor."+viewName);
      	      setLayoutChildTree(panelObj);
      	      collapseOtherNodes(shopfloorEntityType);
            }
        }

        function exploreNodeView(oControlEvent) {
            shopfloorKeyGlobal = oControlEvent.getSource().getText();
            console.log("shopfloorKeyGlobal-Explore" + shopfloorKeyGlobal);
            shopfloorEntityType = shopfloorKeyGlobal;
            var viewData1 = {}; 
            viewData1.EntityName = "ConfigurationValues";
            if (shopfloorEntityType == 'Favourite') viewData1.Condition = [{
                ColumnName: "ConfigurationAttribute.EntityType",
                Value: 'ApplicationUser'
            }, {
                ColumnName: "EntityName",
                Value: sessionUserId
            }, {
                ColumnName: "ConfigurationAttribute.AttributeName",
                Value: shopfloorEntityType
            }];
            else viewData1.Condition = [{
                ColumnName: "ConfigurationAttribute.EntityType",
                Value: 'Industry'
            }, {
                ColumnName: "ConfigurationAttribute.AttributeName",
                Value: shopfloorEntityType
            }];
            viewData1.Projection = {
                AttributeValues: true
            };
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/configuration/SelectDistinctByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                success: function(finalvalue) {
                    if (finalvalue.length > 0) {
                        var finalreturn = [];
                        console.log("Sample", finalvalue);
                        var returnedvalue = finalvalue[0].AttributeValues.split(";");
                        console.log("returnedvalue", returnedvalue);
                        returnedvalue = returnedvalue.sort();
                        for (var i = 0; i < returnedvalue.length; i++) {
                            if (returnedvalue[i] != "") {
                                var obj = {};
                                obj.AttributeValues = returnedvalue[i];
                                finalreturn[finalreturn.length] = obj;
                            }
                        }
                        console.log("Sample1", finalreturn);
                        var baseshopModel = new sap.ui.model.json.JSONModel();
                        baseshopModel.setData({
                            shopfloorRows: finalreturn
                        });
                        var modelValue = "baseshopModel" + shopfloorKeyGlobal;
                        console.log("modelValue" + modelValue);
                        sap.ui.getCore().setModel(baseshopModel, modelValue);
                        var panelObj = createPanelAndView(shopfloorKeyGlobal + " Explore ", "com.atachi.base.shopfloor.shopfloor_explore");
                        setLayoutRootTree(panelObj);
                        collapseOtherNodes(shopfloorKeyGlobal);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) console.log(JSON.stringify(response.responseText));
                    else console.log("Invalid Service Name");
                },
            });
        }
        var shopfloorLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1300px',
            columns: 3,
            widths: ['200px', '1100px']
        });
        shopfloorTreeCell.setRowSpan(5);
        shopfloorTreeCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        var shopfloorMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
        shopfloorMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
        shopfloorLayout.createRow(shopfloorTreeCell, shopfloorMainCell);

        function setLayoutRootTree(tablePanel) {
            shopfloorMainCell.removeAllContent();
            shopfloorMainCell.addContent(tablePanel);
        }

        function setLayoutChildTree(childPanel) {
            shopfloorMainCell.removeAllContent();
            shopfloorMainCell.addContent(childPanel);
        }
        return shopfloorLayout;
    }
});

function createPanelAndView(panelDesc, viewName) {
    var panel = new sap.ui.commons.Panel();
    panel.setTitle(new sap.ui.core.Title({
        text: panelDesc
    }));
    var view = sap.ui.view({
        viewName: viewName,
        type: sap.ui.core.mvc.ViewType.JS
    });
    panel.removeAllContent();
    panel.addContent(view);
    return panel;
}

function sendEmail(toAddressList, subject, body) {
   
    function addURLParams(url, paranName, paramValue) {
        url = url + paranName + '=' + paramValue + '&';
        return url;
    }
    var toAddress = [];
    if (toAddressList != null && toAddressList.length > 0) {
        var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
        aUrl1 = aUrl1 + "flag=" + "post";
        aUrl1 = aUrl1 + "&body=" + body;
        aUrl1 = aUrl1 + "&subject=" + subject;
        aUrl1 = aUrl1 + "&toAddresList=" + toAddressList;
        aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
        console.log("passing params as data::" + aUrl1);
        $.ajax({
            url: aUrl1,
            method: 'POST',
            success: function(myTxt) {
                console.log(myTxt);
                var statusObj = {};
                statusObj.sentStatus = "Sent";
                statusObj.sentList = toAddressList;
                statusObj.notSentList = "";
                return statusObj;
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    console.log('undefined value from server');
                } else {
                    console.log(jqXHR.responseText);
                }
            }
        });
    } else {
        console.log("5");
        var statusObj = {};
        statusObj.sentList = "";
        statusObj.notSentList = "";
        statusObj.sentStatus = "NotSent";
        return statusObj;
    }
}

function createToAdress(toAddress) {
    this.address = toAddress;
    /*
     * this.email = toAddress; this.type = "to";
     */
}

function checkAndCreateDeviation(sourceName, dcsName, attributeName, currentValue, lowVal, upVal, comments, SHOPFLOOR_OPERATION_NAME, sessionUserId) {
    var inputData = {};
    inputData.EntityName = "Rule";
    inputData.Condition = [{
        ColumnName: "Category",
        Value: "NCR"
    }];
    inputData.Projection = {
        RuleName: true
    };
    inputData.schemaName = schemaPackName;
    inputData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
        contentType: "application/json",
        data: JSON.stringify(inputData),
        dataType: "json",
        success: function(data) {
            if (data != null && data.length > 0) {
                var ruleList = [];
                for (var index = 0; index < data.length; index++) {
                    ruleList[index] = data[index].RuleName;
                }
                if (ruleList.length > 0) {
                    var viewData = {};
                    viewData.EntityName = "ConfigurationValues";
                    viewData.Match = {
                        ConfigurationAttribute: {
                            AttributeType: "DataCollectionSet"
                        }
                    };
                    viewData.Condition = [{
                        ColumnName: "EntityName",
                        Value: ruleList
                    }];
                    viewData.Projection = {
                        EntityName: true,
                        AttributeValues: true
                    };
                    viewData.schemaName = schemaPackName;
                    viewData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(viewData),
                        dataType: "json",
                        success: function(dataList) {
                            console.log("dataList11:-", dataList);
                            var entityList = [];
                            for (var i = 0; i < dataList.length; i++) {
                                var dataListStr = dataList[i].AttributeValues;
                                var entityNameStr = dataList[i].EntityName;
                                var dataListArr = dataListStr.split(";");
                                console.log("dataListArr:-", dataListArr);
                                if (dataListArr.indexOf(dcsName) != -1) {
                                    if (entityList.indexOf(entityNameStr) == -1) {
                                        entityList[entityList.length] = entityNameStr;
                                        console.log("entityList element added=" + entityNameStr + " Dcs Name=" + dcsName);
                                    }
                                }
                            }
                            console.log("Final Rule List=" + entityList);
                            if (entityList.length > 0) createDeviationAndSendEmail(entityList, sourceName, dcsName, attributeName, currentValue, lowVal, upVal, comments, SHOPFLOOR_OPERATION_NAME, sessionUserId);
                            else console.log("Rules not available to send Notifications");
                        },
                    });
                }
            }
        },
    });
}

function createDeviationAndSendEmail(entityList, sourceName, dcsName, attributeName, currentValue, lowVal, upVal, comments, SHOPFLOOR_OPERATION_NAME, sessionUserId) {
    var emailListData = {};
    emailListData.rulesParam = entityList;
    var viewData = {};
    viewData.EntityName = "ConfigurationValues";
    viewData.Match = {
        ConfigurationAttribute: {
            AttributeType: "Email"
        }
    };
    viewData.Condition = [{
        ColumnName: "EntityName",
        Value: entityList
    }];
    viewData.Projection = {
        EntityName: true,
        AttributeValues: true
    };
    viewData.schemaName = schemaPackName;
    viewData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
        contentType: "application/json",
        data: JSON.stringify(viewData),
        dataType: "json",
        success: function(emailList) {
            console.log("emailList List", emailList);
            var toAddressList = [];
            for (var indexEmail = 0; indexEmail < emailList.length; indexEmail++) {
                var emailListStr = emailList[indexEmail].AttributeValues;
                var emailListArr = emailListStr.split(";");
                for (var indexEmailList = 0; indexEmailList < emailListArr.length; indexEmailList++) {
                    console.log("indexEmailList:-", indexEmailList);
                    if (emailListArr[indexEmailList] != "" && toAddressList.indexOf(emailListArr[indexEmailList]))
                        if (toAddressList.indexOf(emailListArr[indexEmailList]) == -1) {
                            toAddressList[toAddressList.length] = emailListArr[indexEmailList];
                        }
                }
            }
            console.log("Email List=" + toAddressList);
            var subject = "Deviation Alert From NGIMES and DCS Name is " + dcsName;
            var body = "Hi Team," + '%0A' + attributeName + " value " + currentValue + " was not within the specified limit from " + lowVal + " to " + upVal + '%0A' + '%0A' + "Thanks" + '%0A' + "NGIMES Support";
            var note = attributeName + " value " + currentValue + " was not within the specified limit from " + lowVal + " to " + upVal + ".";
            var createDeviationData = {};
            var data = {};
            data.NotifiedTo = toAddressList.toString();
            data.Notification = note;
            data.Status = "OPEN";
            if (toAddressList.toString() != null && toAddressList.toString().trim() != "") data.NotificationSent = "TRUE";
            else data.NotificationSent = "FALSE";
            createDeviationData.ContextKeyData = {
                ContextId: CONTEXT_OBJECT.ContextId
            };
            createDeviationData.OperationName = SHOPFLOOR_OPERATION_NAME;
            createDeviationData.UserName = sessionUserId;
            createDeviationData.DcsName = dcsName;
            createDeviationData.SourceName = sourceName;
            createDeviationData.LowerLimit = lowVal;
            createDeviationData.UpperLimit = upVal;
            createDeviationData.Deviation = currentValue;
            createDeviationData.Comments = comments;
            createDeviationData.UnitKeyData = {
                "UnitKey": SHOPFLOOR_DCS_UNIT_KEY
            };
            createDeviationData.JSONEntityData = data;
            createDeviationData.schemaName = schemaPackName;
            createDeviationData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateDeviation.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createDeviationData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log(data);
                    sendEmail(toAddressList, subject, body);
                }
            });
        }
    });
}

function checkAndCreateNCRLog(dcsName, attributeName, currentValue, lowVal, upVal) {
    if (ACTIVE_CONFIGURATION_OBJ != null && ACTIVE_CONFIGURATION_OBJ.NCR) {
        var inputData = {};
        inputData.EntityName = "Rule";
        inputData.Condition = [{
            ColumnName: "Category",
            Value: "NCR"
        }];
        inputData.Projection = {
            RuleName: true
        };
        inputData.schemaName = schemaPackName;
        inputData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(inputData),
            dataType: "json",
            success: function(data) {
                if (data != null && data.length > 0) {
                    var ruleList = [];
                    for (var index = 0; index < data.length; index++) {
                        ruleList[index] = data[index].RuleName;
                    }
                    if (ruleList.length > 0) {
                        var viewData = {};
                        viewData.EntityName = "ConfigurationValues";
                        viewData.Match = {
                            ConfigurationAttribute: {
                                AttributeType: "DataCollectionSet"
                            }
                        };
                        viewData.Condition = [{
                            ColumnName: "EntityName",
                            Value: ruleList
                        }];
                        viewData.Projection = {
                            EntityName: true,
                            AttributeValues: true
                        };
                        viewData.schemaName = schemaPackName;
                        viewData.cdsName = cdsName;
                        $.ajax({
                            type: "POST",
                            url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
                            contentType: "application/json",
                            data: JSON.stringify(viewData),
                            dataType: "json",
                            success: function(dataList) {
                                console.log("dataList11:-", dataList);
                                var entityList = [];
                                for (var i = 0; i < dataList.length; i++) {
                                    var dataListStr = dataList[i].AttributeValues;
                                    var entityNameStr = dataList[i].EntityName;
                                    var dataListArr = dataListStr.split(";");
                                    console.log("dataListArr:-", dataListArr);
                                    if (dataListArr.indexOf(dcsName) != -1) {
                                        if (entityList.indexOf(entityNameStr) == -1) {
                                            entityList[entityList.length] = entityNameStr;
                                            console.log("entityList element added=" + entityNameStr + " Dcs Name=" + dcsName);
                                        }
                                    }
                                }
                                console.log("Final Rule List=" + entityList);
                                if (entityList.length > 0) createNCRLogAndSendEmail(entityList, dcsName, attributeName, currentValue, lowVal, upVal);
                                else console.log("Rules not available to send Notifications");
                            },
                        });
                    }
                }
            },
        });
    }
}

function createNCRLogAndSendEmail(entityList, dcsName, attributeName, currentValue, lowVal, upVal) {
    var emailListData = {};
    emailListData.rulesParam = entityList;
    var viewData = {};
    viewData.EntityName = "ConfigurationValues";
    viewData.Match = {
        ConfigurationAttribute: {
            AttributeType: "Email"
        }
    };
    viewData.Condition = [{
        ColumnName: "EntityName",
        Value: entityList
    }];
    viewData.Projection = {
        EntityName: true,
        AttributeValues: true
    };
    viewData.schemaName = schemaPackName;
    viewData.cdsName = cdsName;
    $.ajax({
        type: "POST",
        url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",
        contentType: "application/json",
        data: JSON.stringify(viewData),
        dataType: "json",
        success: function(emailList) {
            console.log("emailList List", emailList);
            var toAddressList = [];
            for (var indexEmail = 0; indexEmail < emailList.length; indexEmail++) {
                var emailListStr = emailList[indexEmail].AttributeValues;
                var emailListArr = emailListStr.split(";");
                for (var indexEmailList = 0; indexEmailList < emailListArr.length; indexEmailList++) {
                    console.log("indexEmailList:-", indexEmailList);
                    if (emailListArr[indexEmailList] != "" && toAddressList.indexOf(emailListArr[indexEmailList]))
                        if (toAddressList.indexOf(emailListArr[indexEmailList]) == -1) {
                            toAddressList[toAddressList.length] = emailListArr[indexEmailList];
                        }
                }
            }
            console.log("Email List=" + toAddressList);
            var subject = "NCR Alert From NGIMES and DCS Name is " + dcsName;
            var body = "Hi Team,\n\n" + attributeName + " value " + currentValue + " was not within the specified limit from " + lowVal + " to " + upVal + ".\n\n Thanks\n NGIMES TEAM";
            var note = attributeName + " value " + currentValue + " was not within the specified limit from " + lowVal + " to " + upVal + ".";
            var createNCRLogData = {};
            var data = {};
            data.NotifiedTo = toAddressList.toString();
            data.Notification = note;
            data.Status = "OPEN";
            if (toAddressList.toString() != null && toAddressList.toString().trim() != "") data.NotificationSent = "TRUE";
            else data.NotificationSent = "FALSE";
            createNCRLogData.ContextKeyData = {
                ContextId: CONTEXT_OBJECT.ContextId
            };
            createNCRLogData.DcsName = dcsName;
            createNCRLogData.UnitKeyData = {
                "UnitKey": SHOPFLOOR_DCS_UNIT_KEY
            };
            createNCRLogData.JSONEntityData = data;
            createNCRLogData.schemaName = schemaPackName;
            createNCRLogData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateNCRLog.xsjs",
                contentType: "application/json",
                data: JSON.stringify(createNCRLogData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log(data);
                    sendEmail(toAddressList, subject, body);
                }
            });
        }
    });
}

function addURLParams(url, paranName, paramValue) {
    url = url + paranName + '=' + paramValue + '&';
    return url;
}

function callNGIMES(params) {
    var body = params.body.trim();
    var subject = params.subject.trim();
    var toAddressList = params.toAddressList.trim();
    var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
    aUrl1 = aUrl1 + "flag=" + "post";
    aUrl1 = aUrl1 + "&body=" + body;
    aUrl1 = aUrl1 + "&subject=" + subject;
    aUrl1 = aUrl1 + "&toAddresList=" + toAddressList;
    aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
    console.log("passing params as data::" + aUrl1);
    $.ajax({
        url: aUrl1,
        method: 'POST',
        success: function(myTxt) {
            console.log(myTxt);
        },
        error: function(jqXHR, textStatus, errorThrown) {
            if (jqXHR.responseText == undefined) {
                console.log('undefined value from server');
            } else {
                console.log(jqXHR.responseText);
            }
        }
    })
}