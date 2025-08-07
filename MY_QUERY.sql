---select *from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeSets"
 
delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DefectLog" where "DefectCode"='';
select * from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.UnitHistory" where "UnitHistoryKey"=10000853;
select * from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Unit" where "UnitKey"=10000847;
10000848
10,000,853
10000847
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ApplicationUser','1','ApplicationUser',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ApplicationUser',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FirstName','ApplicationUser',1,'FirstName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastName','ApplicationUser',1,'LastName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','ApplicationUser',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Password','ApplicationUser',1,'Password');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ModelTransaction','5','ModelTransaction',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','ModelTransaction',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionName','ModelTransaction',1,'TransactionName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MethodName','ModelTransaction',1,'MethodName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionTime','ModelTransaction',1,'TransactionTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('InputParameters','ModelTransaction',1,'InputParameters');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ChangeDescription','ModelTransaction',1,'ChangeDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ChangedBy','ModelTransaction',1,'ChangedBy');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityName','ModelTransaction',1,'EntityName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityKey','ModelTransaction',1,'EntityKey');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('AttributeSet','1','AttributeSet',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityName','AttributeSet',1,'EntityName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityKey','AttributeSet',1,'EntityKey');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_1','AttributeSet',1,'String_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_2','AttributeSet',1,'String_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('String_3','AttributeSet',1,'String_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_1','AttributeSet',1,'Integer_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_2','AttributeSet',1,'Integer_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Integer_3','AttributeSet',1,'Integer_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_1','AttributeSet',1,'Float_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_2','AttributeSet',1,'Float_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Float_3','AttributeSet',1,'Float_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_1','AttributeSet',1,'Boolean_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_2','AttributeSet',1,'Boolean_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Boolean_3','AttributeSet',1,'Boolean_3');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_1','AttributeSet',1,'Binary_1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_2','AttributeSet',1,'Binary_2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Binary_3','AttributeSet',1,'Binary_3');




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Bom','1','Bom',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomName','Bom',1,'BomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomRevision','Bom',1,'BomRevision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Source','Bom',1,'Source');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('BomItem','1','BomItem',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomItemName','BomItem',1,'BomItemName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartName','BomItem',1,'PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AlternatePartName','BomItem',1,'AlternatePartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowName','BomItem',1,'WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowStepName','BomItem',1,'WorkflowStepName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BomName','BomItem',1,'BomName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartId','BomItem',1,'PartId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PlannedQty','BomItem',1,'PlannedQty');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Level','BomItem',1,'Level');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Sequence','BomItem',1,'Sequence');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('CheckList','1','CheckList',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListName','CheckList',1,'CheckListName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListDataCollection','CheckList',1,'CheckListDataCollection');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListDescription','CheckList',1,'CheckListDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('CheckListItems','1','CheckListItems',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CheckListItemName','CheckListItems',1,'CheckListItemName');
--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DataCollectionSetAttribute";
--select * from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DataCollectionSetAttribute";
--select * from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.DataCollectionSet";

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Customer','1','Customer',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CustomerName','Customer',1,'CustomerName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressType','Customer',1,'AddressType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine1','Customer',1,'AddressLine1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AddressLine2','Customer',1,'AddressLine2');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('City','Customer',1,'City');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('State','Customer',1,'State');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ZIP','Customer',1,'ZIP');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Country','Customer',1,'Country');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailId','Customer',1,'EmailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PhoneNumber','Customer',1,'PhoneNumber');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('DataCollectionSet','1','DataCollectionSet',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsName','DataCollectionSet',1,'DcsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','DataCollectionSet',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsDescription','DataCollectionSet',1,'DcsDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsType','DataCollectionSet',1,'DcsType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EntityFile','DataCollectionSet',1,'EntityFile');

           
         
        
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('DataCollectionSetAttribute','3','DataCollectionSetAttribute',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DcsKey','DataCollectionSetAttribute',1,'DcsKey');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeName','DataCollectionSetAttribute',1,'AttributeName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('AttributeType','DataCollectionSetAttribute',1,'AttributeType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Length','DataCollectionSetAttribute',1,'Length');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Precision','DataCollectionSetAttribute',1,'Precision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','DataCollectionSetAttribute',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','DataCollectionSetAttribute',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','DataCollectionSetAttribute',1,'DefaultValue');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('AttributeMap','3','AttributeMap',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MapId','AttributeMap',1,'MapId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserAttribute','AttributeMap',1,'UserAttribute');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ApplicationAttribute','AttributeMap',1,'ApplicationAttribute');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ObjectType','AttributeMap',1,'ObjectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LowerLimit','AttributeMap',1,'LowerLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UpperLimit','AttributeMap',1,'UpperLimit');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultValue','AttributeMap',1,'DefaultValue');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnEditType','AttributeMap',1,'ColumnEditType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Configuration','1','Configuration',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ConfigurationName','Configuration',1,'ConfigurationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ConfigurationDescription','Configuration',1,'ConfigurationDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Email','1','Email',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailName','Email',1,'EmailName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FirstName','Email',1,'FirstName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastName','Email',1,'LastName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EmailDescription','Email',1,'EmailDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Equipment','1','Equipment',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentName','Equipment',1,'EquipmentName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('EquipmentDescription','Equipment',1,'EquipmentDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Roles','1','Roles',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesName','Roles',1,'RolesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesDescription','Roles',1,'RolesDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Rule','1','Rule',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RuleName','Rule',1,'RuleName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RolesDescription','Rule',1,'RuleDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RuleType','Rule',1,'RuleType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Source','Rule',1,'Source');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','Rule',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Value','Rule',1,'Value');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Privileges','1','Privileges',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrivilegesName','Privileges',1,'PrivilegesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PrivilegesDescription','Privileges',1,'PrivilegesDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Certification','1','Certification',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CertificationName','Certification',1,'CertificationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CertificationDescription','Certification',1,'CertificationDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Factory','1','Factory',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FactoryName','Factory',1,'FactoryName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FactoryDescription','Factory',1,'FactoryDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ExportHeader','4','ExportHeader',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportJobId','ExportHeader',1,'ExportJobId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ExportHeader',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportJobStatus','ExportHeader',1,'ExportJobStatus');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportStartTime','ExportHeader',1,'ExportStartTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportCompleteTime','ExportHeader',1,'ExportCompleteTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TotalRecordsExported','ExportHeader',1,'TotalRecordsExported');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExportFile','ExportHeader',1,'ExportFile');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ExportDetails','4','ExportDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DetailId','ExportDetails',1,'DetailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordId','ExportDetails',1,'RecordId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordType','ExportDetails',1,'RecordType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('GroupMembers','3','GroupMembers',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MemberName','GroupMembers',1,'MemberName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('MemberType','GroupMembers',1,'MemberType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupName','GroupMembers',1,'GroupName');



insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Groups','3','Groups',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupName','Groups',1,'GroupName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('GroupDescription','Groups',1,'GroupDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ImportHeader','4','ImportHeader',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportJobId','ImportHeader',1,'ImportJobId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','ImportHeader',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportJobStatus','ImportHeader',1,'ImportJobStatus');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportStartTime','ImportHeader',1,'ImportStartTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportCompleteTime','ImportHeader',1,'ImportCompleteTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TotalRecordsImported','ImportHeader',1,'TotalRecordsImported');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportFile','ImportHeader',1,'ImportFile');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ImportDetails','4','ImportDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DetailId','ImportDetails',1,'DetailId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordId','ImportDetails',1,'RecordId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RecordType','ImportDetails',1,'RecordType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ImportType','ImportDetails',1,'ImportType');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Appsloginandlogouttime','5','Appsloginandlogouttime',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SessionId','Appsloginandlogouttime',1,'SessionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('UserId','Appsloginandlogouttime',1,'UserId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('CreationTime','Appsloginandlogouttime',1,'CreationTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastLoginTime','Appsloginandlogouttime',1,'LastLoginTime');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('LastLogoutTime','Appsloginandlogouttime',1,'LastLogoutTime');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Operation','1','Operation',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('OperationName','Operation',1,'OperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('OperationDescription','Operation',1,'OperationDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('PageDetails','1','PageDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PageDetailsName','PageDetails',1,'PageDetailsName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PageDetailsDescription','PageDetails',1,'PageDetailsDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','PageDetails',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('URL','PageDetails',1,'URL');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Title','PageDetails',1,'Title');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Part','1','Part',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartName','Part',1,'PartName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartRevision','Part',1,'PartRevision');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('PartDescription','Part',1,'PartDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','Part',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ExpirationDate','Part',1,'ExpirationDate');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('DefaultRouteId','Part',1,'DefaultRouteId');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ProductionLine','1','ProductionLine',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProductionLineName','ProductionLine',1,'ProductionLineName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ProductionLineDescription','ProductionLine',1,'ProductionLineDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('ReasonCodes','1','ReasonCodes',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ReasonCodesName','ReasonCodes',1,'ReasonCodesName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ReasonCodesDescription','ReasonCodes',1,'ReasonCodesDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Category','ReasonCodes',1,'Category');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Operations','ReasonCodes',1,'Operations');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Table','6','Table',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TableName','Table',1,'TableName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TableDescription','Table',1,'TableDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Purge','Table',1,'Purge');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('BackwordCompatability','Table',1,'BackwordCompatability');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('TableColumns','6','TableColumns',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnName','TableColumns',1,'ColumnName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('Viewable','TableColumns',1,'Viewable');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('ColumnDescription','TableColumns',1,'ColumnDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkCenter','1','WorkCenter',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkCenterName','WorkCenter',1,'WorkCenterName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkCenterDescription','WorkCenter',1,'WorkCenterDescription');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('Workflow','1','Workflow',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowName','Workflow',1,'WorkflowName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowDescription','Workflow',1,'WorkflowDescription');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkflowDetails','8','WorkflowDetails',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceOperationName','WorkflowDetails',1,'SourceOperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TargetOperationName','WorkflowDetails',1,'TargetOperationName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceConnectType','WorkflowDetails',1,'SourceConnectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TargetConnectType','WorkflowDetails',1,'TargetConnectType');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceXPosition','WorkflowDetails',1,'SourceXPosition');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceYPosition','WorkflowDetails',1,'SourceYPosition');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkflowStep','1','WorkflowStep',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkflowId','WorkflowStep',1,'WorkflowId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('SourceName','WorkflowStep',1,'SourceName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('RightMiddleReason','WorkflowStep',1,'RightMiddleReason');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TopCenterReason','WorkflowStep',1,'TopCenterReason');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.Table" values('WorkInstruction','1','WorkInstruction',1,'1');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkInstructionName','WorkInstruction',1,'WorkInstructionName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('WorkInstructionDescription','WorkInstruction',1,'WorkInstructionDescription');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('TransactionId','WorkInstruction',1,'TransactionId');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileName','WorkInstruction',1,'FileName');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileData','WorkInstruction',1,'FileData');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.TableColumns" ("ColumnName","TableLink.TableName","Viewable","ColumnDescription") values('FileType','WorkInstruction',1,'FileType');




insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(1,'','BomItemName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(2,'','PlannedQty','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(3,'','Level','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(4,'','Sequence','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(5,'','PartName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(6,'','AlternatePartName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(7,'','WorkflowName','BomItem',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(8,'','WorkflowStepName','BomItem',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(11,'','BomName','Bom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(12,'','BomRevision','Bom',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(13,'','Source','Bom',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(14,'','UserId','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(15,'','FirstName','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(16,'','LastName','ApplicationUser',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(17,'','EmailId','ApplicationUser',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(18,'','CustomerName','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(19,'','AddressType','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(20,'','AddressLine1','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(21,'','AddressLine2','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(22,'','City','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(23,'','State','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(24,'','ZIP','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(25,'','Country','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(26,'','EmailId','Customer',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(27,'','PhoneNumber','Customer',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(28,'','DcsName','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(29,'','Category','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(30,'','DcsDescription','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(31,'','DcsType','DataCollectionSet',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(32,'','EntityFile','DataCollectionSet',0,0,'',0,'','');

--delete from "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" where "MapId" in(28,29,30,31,32);

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(33,'','EquipmentName','Equipment',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(34,'','EquipmentDescription','Equipment',0,0,'',0,'','');





insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(35,'','FactoryName','Factory',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(36,'','FactoryDescription','Factory',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(37,'','GroupName','Groups',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(38,'','GroupDescription','Groups',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(39,'','OperationName','Operation',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(40,'','OperationDescription','Operation',0,0,'',0,'','');
            
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(41,'','PartName','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(42,'','PartRevision','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(43,'','PartDescription','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(44,'','ExpirationDate','Part',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(45,'','DefaultRouteId','Part',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(46,'','ProductionLineName','ProductionLine',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(47,'','ProductionLineDescription','ProductionLine',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(48,'','WorkflowName','Workflow',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(49,'','WorkflowDescription','Workflow',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(50,'','WorkInstructionName','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(51,'','WorkInstructionDescription','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(52,'','TransactionId','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(53,'','FileName','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(54,'','FileData','WorkInstruction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(55,'','FileType','WorkInstruction',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(56,'','ApplicationAttribute','AttributeMap',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(57,'','UserAttribute','AttributeMap',0,0,'',1,'','');
		
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(58,'','TransactionId','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(59,'','TransactionName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(60,'','MethodName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(61,'','TransactionTime','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(62,'','InputParameters','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(63,'','ChangeDescription','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(64,'','ChangedBy','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(65,'','EntityName','ModelTransaction',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(66,'','EntityKey','ModelTransaction',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(67,'','CheckListName','CheckList',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(68,'','CheckListDataCollection','CheckList',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(69,'','CheckListDescription','CheckList',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(70,'','CheckListItemName','CheckListItems',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(78,'','CertificationName','Certification',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(79,'','CertificationDescription','Certification',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(81,'','PrivilegesName','Privileges',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(82,'','PrivilegesDescription','Privileges',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(83,'','RolesName','Roles',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(84,'','RolesDescription','Roles',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(85,'','ConfigurationName','Configuration',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(86,'','ConfigurationDescription','Configuration',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(87,'','RuleName','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(88,'','RuleDescription','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(89,'','RuleType','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(90,'','Source','Rule',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(91,'','Value','Rule',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(92,'','EmailName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(93,'','FirstName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(94,'','LastName','Email',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(95,'','EmailDescription','Email',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(96,'','PageDetailsName','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(97,'','PageDetailsDescription','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(98,'','Category','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(99,'','URL','PageDetails',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(100,'','Title','PageDetails',0,0,'',0,'','');

insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(101,'','ReasonCodesName','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(102,'','ReasonCodesDescription','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(103,'','Category','ReasonCodes',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(104,'','Operations','ReasonCodes',0,0,'',0,'','');


insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(105,'','WorkCenterName','WorkCenter',0,0,'',0,'','');
insert into "AtachiNGIMES"."AtachiNGIMES::CDSAtachiNGIMES.AttributeMap" values(106,'','WorkCenterDescription','WorkCenter',0,0,'',0,'','');


 
