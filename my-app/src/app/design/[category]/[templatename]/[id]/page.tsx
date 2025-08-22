import { notFound } from 'next/navigation';
import { ENHANCED_MOCK_TEMPLATES } from '@/lib/data/enhanced-templates';
import { getEditableTemplateById } from '@/lib/data/editable-templates';
import EditorLayout from '@/components/editor/EditorLayout';

interface DesignPageProps {
  params: Promise<{
    category: string;
    templatename: string;
    id: string;
  }>;
}

export default async function DesignPage({ params }: DesignPageProps) {
  const { category, templatename, id } = await params;

  // Find the template by ID
  const template = ENHANCED_MOCK_TEMPLATES.find(t => t.id === id);

  if (!template) {
    console.error('Template not found:', { category, templatename, id });
    notFound();
  }

  // Get the editable template data
  const editableTemplate = getEditableTemplateById(id);

  if (!editableTemplate) {
    console.error('Editable template not found for ID:', id);
    notFound();
  }

  console.log('Design page params:', params);
  console.log('Found template:', template);
  console.log('Editable template data:', editableTemplate);

  return (
    <div className="h-screen bg-gray-50">
      <EditorLayout initialTemplate={editableTemplate} />
    </div>
  );
}