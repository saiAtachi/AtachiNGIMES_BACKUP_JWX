/**
 * This file contains all the validation related error messages
 */
attributeSetArray = [ "String_1", "String_2", "String_3", "Integer_1",
		"Integer_2", "Integer_3", "Float_1", "Float_2", "Float_3", "Boolean_1",
		"Boolean_2", "Boolean_3", "Binary_1", "Binary_2", "Binary_3" ];
var reservedWords = ["accessible", "descending"/*, "join"*/, "outer", "action",
		"distinct", "key", "parameters", "add", "element", "keys", "plus",
		"alias", "else", "le", "prototype *", "also", "entity", "left",
		"raise", "and", "enum", "let", "requires", "annotation", "eq", "like",
		"return", "application", "escape", "limit", "right", "apply", "except",
		"lt", "role", "as", "exists", "max", "select", "asc", "export", "min",
		"SQLScript *", "ascending", "foreach", "minus", "sum", "association",
		"from", "namespace", "this", "avg", "ge", "ne", "to", "backlink",
		"group", "not", "top", "between", "gt", "null", "transient", "by",
		"HANAJS *", "offset", "type", "const", "having", "on", "union",
		"count", "if", "one", "view", "default", "in", "onerror", "where",
		"define", "intersect", "or", "with", "desc", "is", "order", "__count",
		"__next", "__prev", "__metadata"];

var reasonCodes_Category = [ "HOLD", "SCRAP", "MATERIAL ISSUE",
		"MATERIAL RECEIVING", "EQUIPMENT MAINTENANCE", "DEFECT", "TEST",
		"PASS", "FAIL", "CHANGE STATUS", "GAIN REASON", "LOSS REASON",
		"RELEASE","Complete", "NA" ];

var rawMaterialFinished = ["One To One","One To Many"];

var samplingPlan_Category 	= [ "WHOLE", "PARTIAL" ];
var samplingStage_Category  = [ "PRODUCTION","PREPRODUCTION","POSTPRODUCTION" ];
var testResult_Category 	= [ "APPROVED", "REJECTED" ];
var dcsType_Category 		= [ "Unit", "Equipment","Equipment-Production","Equipment-Cleaning-Simple","Equipment-Cleaning-Complete","Equipment-Maintenance-Off-Production","Sampling Data–Pre-Production","Sampling Data-Production"];
var pdsSet 					= [ "Set1", "Set2","Set3","Set4","Set5","Set6","Set7","Set8","Set9","Set10"];
var BomItemClassification 	= ["Extra Granular material","Intra Granual Material","Solvent"];
var checkListType_Category 	= [ "Unit", "Equipment"];
var EquipmentMaintenanceLog_Category = ["Equipment Maintenance","Equipment-Cleaning-Simple","Equipment-Cleaning-Complete","Equipment-Maintenance-Off-Production"];
var PART_TYPE_CONSTANT 			= [ "PRODUCT", "COMPONENT","RAW MATERIAL", "SEMI-FINISHED" ];
var ENFORCEMENT_CONSTANT 		= [ "Optional", "Mandatory" ];
var EPROCEDURE_TYPE_CONSTANT 	= [ "CheckList", "DataCollectionSet", "Comments" ];
var MTSO 						= [ "Hourly", "Daily" ];
var AXIS 						= [ "LHS", "RHS" ];
var TIMEZONE_DEFAULT 			= ["PST","EST",'INDIA'];
var MONTHS_CONSTANT 			= [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug","Sep", "Oct", "Nov", "Dec" ];

var SHOPFLOOR_TREENODES = {
		"TreeNodes" : [

{
		"Node" : "Box Contents",
		"ViewName" : "Box_Contents"
	},              
		{
			"Node" : "Bill Of Materials",
			"ViewName" : "billOfMaterial"
		},{
			"Node" : "BMR",
			"ViewName" : "BMR"
		},
		{
			"Node" : "BMR Editor",
			"ViewName" : "bmrEditor"
		},{
			"Node" : "BMR Report",
			"ViewName" : "ProcessSetBMR2"
		}
		,{
			 "Node" : "BMR Summary",
		     "ViewName" : "BmrYcrSummary"
		},		
		{
			"Node" : "Change Context",
			"ViewName" : "ChangeContext"
		},
	 	{
			"Node" : "Checklist",
			"ViewName" : "Checklist"
		},		
		{
			"Node" : "Cockpit",
			"ViewName" : "Cockpit"
		}, 
		{
			"Node" : "Cockpit1",
			"ViewName" : "Cockpit1"
		},
		{
			"Node" : "Consumption",
			"ViewName" : "Consumption"
		},
		{
			"Node" : "Create Batch Lot",
			"ViewName" : "CreateBatchLot"
		}, 
		{
			"Node" : "Create MTS Batch Lot",
			"ViewName" : "CreateMTSBatchLot"
		},
	 	{
			"Node" : "Create MTS Unit",
			"ViewName" : "Unit_Creation"
		},
		{
			"Node" : "Create Plan Order",
			"ViewName" : "Create_PlanOrder"
		},
		{
			"Node" : "Create Work Order Lot",
			"ViewName" : "Create_WorkOrder"
		},{
			"Node" : "Create Work Plan Order",
			"ViewName" : "Create_PlanWorkOrder"
		},
		{
			"Node" : "Data Collection",
			"ViewName" : "Data_Collection"
		},
		{
			"Node" : "Detailed Summary",
			"ViewName" : "DetailedSummary"
		},
		{
			"Node" : "Deviation",
			"ViewName" : "Deviation"
		},
		{
			"Node" : "eBMR",
			"ViewName" : "eBMR"
		}, 
		{
			"Node" : "eDHR",
			"ViewName" : "eDHR"
		},
		{
			"Node" : "Equipment Maintenance Log",
			"ViewName" : "equipmentMaintenanceLog"
		},
		{
			"Node" : "Equipment Log History",
			"ViewName" : "EquipmentLogHistory"			
		},
		{
			"Node" : "Finished Goods Sampling",
			"ViewName" : "FinishedGoodsSampling"
		},
		{
			"Node" : "Finished Material Master Storage",
			"ViewName" : "FinishedMaterialMasterStorage"
		},
		{
			"Node" : "Finished Weighing and Dispensing",
			"ViewName" : "FinishedWeighingandDispensing"
		},
		{
			"Node" : "Genealogy",
			"ViewName" : "Genealogy"
		},
	 	{
			"Node" : "Label",
			"ViewName" : "Label"
		}, 
	 	{
			"Node" : "Lot History",
			"ViewName" : "Lot_History"
		},
	 	{
			"Node" : "Lot Loss/Gain",
			"ViewName" : "Lot_LossGainDetails"			
		}, 
		{
			"Node" : "Lot Merging",
			"ViewName" : "lotMerging"
		}, 
		{
			"Node" : "Lot Splits",
			"ViewName" : "LotSplit"
		}, 		
		{
			"Node" : "Manufacturing Order",
			"ViewName" : "Manufacturingorder"
		}, 
	 	{
			"Node" : "Material Master Storage",
			"ViewName" : "MaterialMasterStorage"
		},  
		{
			"Node" : "Material Receiving",
			"ViewName" : "materialReceiving"
		},
		{
			"Node" : "Material Summary",
			"ViewName" : "Material_Summary"
			
		 },
		 {
				"Node" : "Mold Store Inventory",
				"ViewName" : "MoldStoreInventory"
		},
		{
			"Node" : "NCR",
			"ViewName" : "NCR"
		},
		
		{
			"Node" : "Non Std Transactions",
			"ViewName" : "Non_Std_Transactions"
		}	,
		{
			"Node" : "Packing Material Receiving",
			"ViewName" : "PackingmaterialReceiving"
		},
		{
			"Node" : "PM Reserved and Issued",
			"ViewName" : "PbomRMReservedandIssued"
		},
		{
			"Node" : "Plan History",
			"ViewName" : "PlanHistory"
		},
		{
			"Node" : "Process BMR",
			"ViewName" : "ProcessBMR1"
		},
		{
			"Node" : "Receiving Material Sampling",
			"ViewName" : "ReceivingMaterialSampling"
		},
		{
			"Node" : "RM Reserved and Issued",
			"ViewName" : "RM Reserved and Issued"
		},
	 	{
			"Node" : "Weighing and Dispensing",
			"ViewName" : "Weighing and Dispensing"
		},
		{
			"Node" : "WIP",
			"ViewName" : "Wip"
		},
		{
			"Node" : "Work Order History",
			"ViewName" : "WorkOrder_History"
		},{
			"Node" : "Unit History",
			"ViewName" : "Unit_History"
		},
		
		{
			"Node" : "Std Transactions",
			"ViewName" : "Standard_Transactions"
		},{
			"Node" : "Stock",
			"ViewName" : "Stock"
		},{
			"Node" : "Consumption_Batch",
			"ViewName" : "ConsumptionBatch"
		},{
			"Node" : "Material Reservation Summary",
			"ViewName" : "MaterialReservationSummary"
		},{
			"Node" : "Consumption_Packing",
			"ViewName" : "ConsumptionPacking"
		},{
			"Node" : "Furnace Temperature",
			"ViewName" : "FurnaceTemperature"
		},{
			"Node" : "Manage SOP",
			"ViewName" : "Attachment"
		},{
			"Node" : "Equipment Defect Log",
			"ViewName" : "EquipmentDefectsLog"
		},{
			"Node" : "Equipment Defect Close",
			"ViewName" : "EquipmentDefectsClose"
		},{
			"Node" : "Equipment Defect Log Details",
			"ViewName" : "EquipmentDefectsLogDetails"
		},
		{
			"Node" : "Equipment Defects Summary",
			"ViewName" : "EquipmentDefectsSummary"
		},{
			"Node" : "Equipment Defect Log Test",
			"ViewName" : "EquipmentDefectsLogTest"
		},{
			"Node" : "Equipment Defect Log Test2",
			"ViewName" : "EquipmentDefectsLogTest2"
		},{
			"Node" : "Asset Management",
			"ViewName" : "Assetmgnt"
		},{
			"Node" : "Mold Inventory",
			"ViewName" : "MoldInventory"
		},{
			"Node" : "Mold Assign/Replace",
			"ViewName" : "Assetmgnt_Form"
		},{
			"Node" : "Mold History",
			"ViewName" : "Mold_History"
		},{
			"Node" : "Mold Issue",
			"ViewName" : "Mold_Issue"
		},{
			"Node" : "Mold Repair",
			"ViewName" : "Mold_Repair"
		},{
			"Node" : "Mold Usage Time",
			"ViewName" : "Mold_UsageTime"
		},{
			"Node" : "Mold Context",
			"ViewName" : "Mold_Context"
		},{
			"Node" : "Multiple Equipments Defects Log",
			"ViewName" : "MultipleEquipmentsDefectsLog"
		},{
			"Node" : "Context Wise Equipments Defects",
			"ViewName" : "ContextWiseEquipmentsDefects"
		},{
			"Node" : "Mold Repair Count",
			"ViewName" : "Mold_RepairCount"
		},{
			"Node" : "Mold MostExpensive/Fragile Section",
			"ViewName" : "Mold_MostExpensiveFragileSection"
		},{
			"Node" : "Mold Assign",
			"ViewName" : "MoldAssign"
		},{
			"Node" : "Multiple Selection",
			"ViewName" : "MultipleSelection"
		},{
			"Node" : "Timesheet Approve",
			"ViewName" : "timesheet2"
		},{
			"Node" : "Time Sheet",
			"ViewName" : "TimeSheetEntry"
		},{
			"Node" : "Timesheet History",
			"ViewName" : "Timesheethistory"
		},{
			"Node" : "Timesheet Invoice",
			"ViewName" : "TimesheetInvoice"
		},{
			"Node" : "DB Schema",
			"ViewName" : "DBSchema"
		},{
			"Node" : "OEE",
			"ViewName" : "Equipments_OEE"
		},{
			"Node" : "Process BMRQC",
			"ViewName" : "ProcessBMR1QC"
		},{
			"Node" : "Change Context QC",
			"ViewName" : "contextQC"
		},{
			"Node" : "Energy Management",    
			"ViewName" : "EnergyManagement"
		}/*,{
			"Node" : "Sensor Dashboard",
			"ViewName" : "SensorDash"
		}*/,{
			"Node" : "Sensor Data Collection",
			"ViewName" : "Sensorcollection"
		},{
			"Node" : "Sensor Data History",
			"ViewName" : "SensorDataHistory"
		},{
			"Node" : "Process BMRQC History",
			"ViewName" : "ProcessBMRQCHistory"
		},{
			"Node" : "Equipments Yield",
			"ViewName" : "EquipmentsYield"
		},
		{
			"Node" : "Equipments Report",
			"ViewName" : "EquipmentReport"
		},
		{
			"Node" : "HSMG Tag Data",
			"ViewName" : "HSMGTagData"
		},
		{
			"Node" : "FBP Tag Data",
			"ViewName" : "FBPTagData"
		},{
			"Node" : "SKP PLC Report",
			"ViewName" : "SKP_TagValuesReport"
		},{
			"Node" : "SKP PLC Data",
			"ViewName" : "SKPharmaTagData"    
		},{
			"Node" : "Purdue",
			"ViewName" : "PurdueEquipmentMaintenance"    
		},{
			"Node" : "Bottle Breakage",
			"ViewName" : "Bottle Breakage"
		},{
			"Node" : "Bottle Inspection Report",
			"ViewName" : "Bottle Inspection Report"
		}
	
	]};

var PHARMA_DOSAGE = {"Items":[{"name":"Pellets","value":"P"},{"name":"Granules","value":"G"},
                     {"name":"Tablets","value":"T"},{"name":"Capsules","value":"C"},{"name":"Mups","value":"M"},{"name":"Blended Pellets","value":"PB"}]};
